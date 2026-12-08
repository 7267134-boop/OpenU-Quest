package app.courseman.learn;

import android.content.Context;
import android.util.Log;
import android.webkit.WebResourceResponse;

import androidx.annotation.NonNull;
import androidx.annotation.Nullable;

import org.json.JSONArray;
import org.json.JSONObject;

import java.io.BufferedInputStream;
import java.io.ByteArrayOutputStream;
import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.net.HttpURLConnection;
import java.net.URL;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicBoolean;

/**
 * Native filesystem-backed OTA course pack engine for Courseman.
 * Downloads course bundles on-demand from Cloudflare R2 (via the Courseman Worker API),
 * verifies per-file SHA-256 checksums, supports delta updates and offline serving.
 */
public final class OtaPackEngine {

    private static final String TAG = "CoursemanOTA";
    private static final int CONNECT_TIMEOUT_MS = 15000;
    private static final int READ_TIMEOUT_MS = 60000;

    public interface DownloadListener {
        void onProgress(String courseId, String phase, int pct, String text);
        void onComplete(String courseId, boolean updated, String version, int downloadedCount, long downloadedBytes);
        void onError(String courseId, String errorMessage);
    }

    private final File packsRoot;
    private final File shellDir;
    private final File shellStagingDir;
    private final File shellBackupDir;
    private static final String[] REQUIRED_SHELL_FILES = {
            "index.html", "app.js", "styles.css", "coursePackManager.js"
    };
    private final ExecutorService executor = Executors.newSingleThreadExecutor();
    private final AtomicBoolean cancelled = new AtomicBoolean(false);
    private final AtomicBoolean downloading = new AtomicBoolean(false);

    public OtaPackEngine(@NonNull Context context) {
        this.packsRoot = new File(context.getFilesDir(), "courseman_packs");
        this.shellDir = new File(context.getFilesDir(), "courseman_shell");
        this.shellStagingDir = new File(context.getFilesDir(), "courseman_shell_staging");
        this.shellBackupDir = new File(context.getFilesDir(), "courseman_shell_backup");
        if (!packsRoot.exists()) {
            //noinspection ResultOfMethodCallIgnored
            packsRoot.mkdirs();
        }
    }

    public void shutdown() {
        cancelled.set(true);
        executor.shutdownNow();
    }

    public void cancelActiveDownload() {
        cancelled.set(true);
    }

    @NonNull
    public static String sanitizeCourseId(@Nullable String raw) {
        if (raw == null) return "";
        return raw.replaceAll("[^a-zA-Z0-9_-]", "");
    }

    @NonNull
    private File getCourseDir(@NonNull String courseId) {
        return new File(packsRoot, "course-" + sanitizeCourseId(courseId));
    }

    @NonNull
    public String listInstalledCoursesJson() {
        JSONArray arr = new JSONArray();
        File[] dirs = packsRoot.listFiles();
        if (dirs != null) {
            for (File dir : dirs) {
                if (!dir.isDirectory() || !dir.getName().startsWith("course-")) continue;
                File manifestFile = new File(dir, "course-manifest.json");
                File indexFile = new File(dir, "index.html");
                if (!manifestFile.isFile() || !indexFile.isFile()) continue;
                try {
                    String raw = readTextFile(manifestFile);
                    JSONObject m = new JSONObject(raw);
                    arr.put(m);
                } catch (Exception e) {
                    Log.w(TAG, "Skipping unreadable manifest in " + dir.getName() + ": " + e.getMessage());
                }
            }
        }
        return arr.toString();
    }

    public boolean removeCourse(@NonNull String rawCourseId) {
        String courseId = sanitizeCourseId(rawCourseId);
        if (courseId.isEmpty()) return false;
        File dir = getCourseDir(courseId);
        return deleteRecursively(dir);
    }

    // ==================== IN-APP SHELL / UI OTA SELF-UPDATE ====================

    @Nullable
    public JSONObject getActiveShellMeta(int apkVersionCode) {
        File manifestFile = new File(shellDir, "shell-manifest.json");
        if (!manifestFile.isFile()) return null;
        for (String req : REQUIRED_SHELL_FILES) {
            File f = new File(shellDir, req);
            if (!f.isFile() || f.length() == 0) return null;
        }
        try {
            JSONObject m = new JSONObject(readTextFile(manifestFile));
            int shellBuild = m.optInt("shellBuild", 0);
            if (shellBuild < apkVersionCode) {
                return null;
            }
            return m;
        } catch (Exception e) {
            Log.w(TAG, "Ignoring unreadable shell-manifest.json: " + e.getMessage());
            return null;
        }
    }

    public boolean resetShellUpdate() {
        boolean a = deleteRecursively(shellDir);
        boolean b = deleteRecursively(shellStagingDir);
        boolean c = deleteRecursively(shellBackupDir);
        return a && b && c;
    }

    @Nullable
    public WebResourceResponse resolveShellFile(
            @NonNull String rawRelPath,
            int apkVersionCode,
            @NonNull String appHost
    ) {
        if (getActiveShellMeta(apkVersionCode) == null) return null;
        String clean = rawRelPath;
        int q = clean.indexOf('?');
        if (q >= 0) clean = clean.substring(0, q);
        if (clean.isEmpty() || clean.endsWith("/")) clean = clean + "index.html";
        String relPath = normalizeRelPath(clean);
        if (relPath == null) return null;

        File target = resolveSafeChild(shellDir, relPath);
        if (target == null || !target.isFile()) return null;

        try {
            Map<String, String> headers = new HashMap<>();
            headers.put("Access-Control-Allow-Origin", "https://" + appHost);
            boolean dynamicUi = relPath.endsWith(".html") || relPath.endsWith(".js")
                    || relPath.endsWith(".css") || relPath.endsWith(".webmanifest") || relPath.endsWith(".json");
            headers.put("Cache-Control", dynamicUi ? "no-cache, no-store, must-revalidate" : "public, max-age=31536000");
            headers.put("Content-Length", String.valueOf(target.length()));
            String mime = guessMimeType(relPath);
            String encoding = mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json")
                    ? "utf-8" : null;
            return new WebResourceResponse(mime, encoding, 200, "OK", headers, new FileInputStream(target));
        } catch (IOException e) {
            Log.e(TAG, "Failed opening OTA shell asset " + target + ": " + e.getMessage());
            return null;
        }
    }

    public void installOrUpdateShell(
            @NonNull final String apiBase,
            @NonNull final DownloadListener listener
    ) {
        if (!downloading.compareAndSet(false, true)) {
            listener.onError("__shell__", "הורדה אחרת כבר מתבצעת כרגע");
            return;
        }
        cancelled.set(false);
        executor.execute(() -> {
            try {
                runShellDownload(apiBase.replaceAll("/+$", ""), listener);
            } catch (Exception e) {
                deleteRecursively(shellStagingDir);
                String msg = e.getMessage() != null ? e.getMessage() : "שגיאה בעדכון ממשק האפליקציה";
                Log.e(TAG, "Shell OTA failed: " + msg, e);
                listener.onError("__shell__", msg);
            } finally {
                downloading.set(false);
            }
        });
    }

    private void runShellDownload(
            @NonNull String apiBase,
            @NonNull DownloadListener listener
    ) throws Exception {
        listener.onProgress("__shell__", "manifest", 8, "בודק עדכון ממשק אפליקציה בענן...");

        String manifestRaw = fetchText(apiBase + "/api/shell/manifest");
        JSONObject remoteManifest = new JSONObject(manifestRaw);
        String shellVersion = remoteManifest.optString("shellVersion", "1.0.0");
        int shellBuild = remoteManifest.optInt("shellBuild", 1);
        JSONArray remoteFiles = remoteManifest.optJSONArray("files");
        if (remoteFiles == null || remoteFiles.length() == 0) {
            throw new IOException("מניפסט ממשק האפליקציה ריק או לא תקין");
        }

        deleteRecursively(shellStagingDir);
        if (!shellStagingDir.mkdirs()) {
            throw new IOException("לא ניתן ליצור תיקיית עדכון זמנית");
        }

        int totalCount = remoteFiles.length();
        int downloadedCount = 0;
        long downloadedBytes = 0L;

        for (int i = 0; i < totalCount; i++) {
            if (cancelled.get()) {
                throw new IOException("העדכון בוטל על ידי המשתמש");
            }
            JSONObject f = remoteFiles.getJSONObject(i);
            String relPath = normalizeRelPath(f.optString("path", ""));
            if (relPath == null) continue;
            String expectedHash = f.optString("sha256", "");
            long expectedSize = f.optLong("sizeBytes", -1L);
            File stagedTarget = resolveSafeChild(shellStagingDir, relPath);
            if (stagedTarget == null) {
                throw new IOException("נתיב קובץ לא חוקי: " + relPath);
            }

            // Delta optimization: reuse already-valid file from existing shellDir
            File existing = resolveSafeChild(shellDir, relPath);
            boolean reused = false;
            if (existing != null && existing.isFile() && (expectedSize < 0 || existing.length() == expectedSize)) {
                if (!expectedHash.isEmpty() && expectedHash.equalsIgnoreCase(computeSha256(existing))) {
                    copyFile(existing, stagedTarget);
                    reused = true;
                }
            }

            int pct = (int) Math.min(94, Math.round(15.0 + ((i + 1.0) * 78.0) / Math.max(1, totalCount)));
            String shortName = relPath.contains("/") ? relPath.substring(relPath.lastIndexOf('/') + 1) : relPath;
            if (!reused) {
                listener.onProgress("__shell__", "downloading", pct,
                        "מעדכן " + shortName + " (" + (i + 1) + "/" + totalCount + ")...");
                String fileUrl = apiBase + "/api/shell/file/" + encodeUrlPath(relPath);
                long written = downloadFileWithSha256(fileUrl, stagedTarget, expectedHash, null);
                downloadedCount++;
                downloadedBytes += written;
            } else {
                listener.onProgress("__shell__", "verifying", pct,
                        "מאמת " + shortName + " (" + (i + 1) + "/" + totalCount + ")...");
            }
        }

        // Strict integrity validation before atomic swap
        for (String req : REQUIRED_SHELL_FILES) {
            File f = new File(shellStagingDir, req);
            if (!f.isFile() || f.length() == 0) {
                throw new IOException("קובץ ממשק חיוני חסר בחבילת העדכון: " + req);
            }
        }

        JSONObject localMeta = new JSONObject();
        localMeta.put("shellVersion", shellVersion);
        localMeta.put("shellBuild", shellBuild);
        localMeta.put("installedAt", System.currentTimeMillis());
        localMeta.put("files", remoteFiles);
        try (FileOutputStream fos = new FileOutputStream(new File(shellStagingDir, "shell-manifest.json"))) {
            fos.write(localMeta.toString(2).getBytes(StandardCharsets.UTF_8));
        }

        // Atomic swap with rollback protection
        deleteRecursively(shellBackupDir);
        boolean hadPrev = shellDir.exists();
        if (hadPrev && !shellDir.renameTo(shellBackupDir)) {
            throw new IOException("כשל בגיבוי הממשק הקודם");
        }
        if (!shellStagingDir.renameTo(shellDir)) {
            if (hadPrev) {
                //noinspection ResultOfMethodCallIgnored
                shellBackupDir.renameTo(shellDir);
            }
            throw new IOException("כשל בהחלפת קבצי הממשק");
        }
        deleteRecursively(shellBackupDir);

        listener.onProgress("__shell__", "done", 100, "הממשק עודכן בהצלחה לגרסה v" + shellVersion + "! מרענן...");
        listener.onComplete("__shell__", true, shellVersion, downloadedCount, downloadedBytes);
    }

    private static void copyFile(@NonNull File src, @NonNull File dst) throws IOException {
        File parent = dst.getParentFile();
        if (parent != null && !parent.exists() && !parent.mkdirs()) {
            throw new IOException("Failed to create dir: " + parent);
        }
        try (InputStream in = new BufferedInputStream(new FileInputStream(src), 32768);
             FileOutputStream out = new FileOutputStream(dst)) {
            byte[] buf = new byte[32768];
            int n;
            while ((n = in.read(buf)) != -1) out.write(buf, 0, n);
        }
    }

    public void installOrUpdateCourse(
            @NonNull final String apiBase,
            @NonNull final String rawCourseId,
            final boolean includeAudio,
            @NonNull final DownloadListener listener
    ) {
        final String courseId = sanitizeCourseId(rawCourseId);
        if (courseId.isEmpty()) {
            listener.onError(rawCourseId, "מזהה קורס לא תקין");
            return;
        }
        if (!downloading.compareAndSet(false, true)) {
            listener.onError(courseId, "הורדה אחרת כבר מתבצעת כרגע");
            return;
        }
        cancelled.set(false);

        executor.execute(() -> {
            try {
                runDownload(apiBase.replaceAll("/+$", ""), courseId, includeAudio, listener);
            } catch (Exception e) {
                String msg = e.getMessage() != null ? e.getMessage() : "שגיאה בהורדת החבילה";
                Log.e(TAG, "OTA download failed for " + courseId + ": " + msg, e);
                listener.onError(courseId, msg);
            } finally {
                downloading.set(false);
            }
        });
    }

    private void runDownload(
            @NonNull String apiBase,
            @NonNull String courseId,
            boolean includeAudio,
            @NonNull DownloadListener listener
    ) throws Exception {
        listener.onProgress(courseId, "manifest", 5, "בודק גרסה אחרונה בענן...");

        String manifestUrl = apiBase + "/api/courses/" + URLEncoder.encode(courseId, "UTF-8") + "/manifest";
        String manifestRaw = fetchText(manifestUrl);
        JSONObject remoteManifest = new JSONObject(manifestRaw);
        String version = remoteManifest.optString("version", "1.0.0");
        JSONArray remoteFiles = remoteManifest.optJSONArray("files");
        if (remoteFiles == null || remoteFiles.length() == 0) {
            throw new IOException("מניפסט הקורס ריק או לא תקין");
        }

        File courseDir = getCourseDir(courseId);
        if (!courseDir.exists() && !courseDir.mkdirs()) {
            throw new IOException("לא ניתן ליצור תיקיית אחסון לקורס");
        }

        boolean hadAudio = false;
        String prevVersion = "";
        File localManifestFile = new File(courseDir, "course-manifest.json");
        if (localManifestFile.isFile()) {
            try {
                JSONObject prev = new JSONObject(readTextFile(localManifestFile));
                hadAudio = prev.optBoolean("includeAudio", false);
                prevVersion = prev.optString("version", "");
            } catch (Exception ignored) {
            }
        }
        boolean effectiveAudio = includeAudio || hadAudio;

        List<JSONObject> wantedFiles = new ArrayList<>();
        List<JSONObject> deltaFiles = new ArrayList<>();
        long totalDeltaBytes = 0L;

        for (int i = 0; i < remoteFiles.length(); i++) {
            JSONObject f = remoteFiles.getJSONObject(i);
            String tier = f.optString("tier", "core");
            if (!effectiveAudio && !"core".equals(tier)) continue;
            wantedFiles.add(f);

            String relPath = normalizeRelPath(f.optString("path", ""));
            if (relPath == null) continue;
            String expectedHash = f.optString("sha256", "");
            long expectedSize = f.optLong("sizeBytes", -1L);
            File target = resolveSafeChild(courseDir, relPath);

            boolean alreadyValid = false;
            if (target != null && target.isFile() && (expectedSize < 0 || target.length() == expectedSize)) {
                if (expectedHash.isEmpty() || expectedHash.equalsIgnoreCase(computeSha256(target))) {
                    alreadyValid = true;
                }
            }
            if (!alreadyValid) {
                deltaFiles.add(f);
                totalDeltaBytes += Math.max(1L, expectedSize);
            }
        }

        if (deltaFiles.isEmpty() && localManifestFile.isFile() && version.equals(prevVersion) && (effectiveAudio == hadAudio)) {
            listener.onProgress(courseId, "done", 100, "הקורס כבר מעודכן לגרסה " + version + "!");
            listener.onComplete(courseId, false, version, 0, 0L);
            return;
        }

        long doneBytes = 0L;
        long lastEmitMs = 0L;
        long denom = Math.max(1L, totalDeltaBytes);

        for (int i = 0; i < deltaFiles.size(); i++) {
            if (cancelled.get()) {
                throw new IOException("ההורדה בוטלה על ידי המשתמש");
            }
            JSONObject f = deltaFiles.get(i);
            String relPath = normalizeRelPath(f.optString("path", ""));
            if (relPath == null) continue;
            String expectedHash = f.optString("sha256", "");
            long fileSize = Math.max(1L, f.optLong("sizeBytes", 1L));
            File target = resolveSafeChild(courseDir, relPath);
            if (target == null) {
                throw new IOException("נתיב קובץ לא חוקי: " + relPath);
            }

            int idxDisplay = i + 1;
            int totalCount = deltaFiles.size();
            String shortName = relPath.contains("/") ? relPath.substring(relPath.lastIndexOf('/') + 1) : relPath;
            int startPct = (int) Math.min(98, Math.round(10.0 + (doneBytes * 88.0) / denom));
            listener.onProgress(courseId, "downloading", startPct,
                    "מוריד " + shortName + " (" + idxDisplay + "/" + totalCount + ")...");

            String fileUrl = apiBase + "/api/content/" + URLEncoder.encode(courseId, "UTF-8") + "/" + encodeUrlPath(relPath);
            final long baseDone = doneBytes;
            final long[] emitClock = new long[]{lastEmitMs};

            long written = downloadFileWithSha256(fileUrl, target, expectedHash, bytesSoFar -> {
                long now = System.currentTimeMillis();
                if (now - emitClock[0] >= 150L) {
                    emitClock[0] = now;
                    int pct = (int) Math.min(98, Math.round(10.0 + ((baseDone + bytesSoFar) * 88.0) / denom));
                    listener.onProgress(courseId, "downloading", pct,
                            "מוריד " + shortName + " (" + idxDisplay + "/" + totalCount + ")...");
                }
            });
            lastEmitMs = emitClock[0];
            doneBytes += Math.max(fileSize, written);
        }

        // Persist local installed manifest atomically
        JSONArray wantedArr = new JSONArray();
        for (JSONObject wf : wantedFiles) wantedArr.put(wf);
        JSONObject localMeta = new JSONObject();
        localMeta.put("courseId", courseId);
        localMeta.put("version", version);
        localMeta.put("includeAudio", effectiveAudio);
        localMeta.put("installedAt", System.currentTimeMillis());
        localMeta.put("files", wantedArr);

        File tmpManifest = new File(courseDir, "course-manifest.json.tmp");
        try (FileOutputStream fos = new FileOutputStream(tmpManifest)) {
            fos.write(localMeta.toString(2).getBytes(StandardCharsets.UTF_8));
        }
        if (localManifestFile.exists()) {
            //noinspection ResultOfMethodCallIgnored
            localManifestFile.delete();
        }
        if (!tmpManifest.renameTo(localManifestFile)) {
            throw new IOException("לא ניתן לשמור את מניפסט הקורס");
        }

        // Prune obsolete files from previous course versions to reclaim device storage
        Set<String> keepSet = new HashSet<>();
        keepSet.add("course-manifest.json");
        for (JSONObject wf : wantedFiles) {
            String p = normalizeRelPath(wf.optString("path", ""));
            if (p != null) keepSet.add(p);
        }
        pruneObsoleteFiles(courseDir, courseDir, keepSet);

        listener.onProgress(courseId, "done", 100, "הקורס הותקן בהצלחה (גרסה " + version + ")!");
        listener.onComplete(courseId, true, version, deltaFiles.size(), doneBytes);
    }

    private void pruneObsoleteFiles(@NonNull File root, @NonNull File current, @NonNull Set<String> keepSet) {
        File[] list = current.listFiles();
        if (list == null) return;
        String rootPath = root.getAbsolutePath();
        for (File item : list) {
            if (item.isDirectory()) {
                pruneObsoleteFiles(root, item, keepSet);
                File[] rem = item.listFiles();
                if (rem != null && rem.length == 0) {
                    //noinspection ResultOfMethodCallIgnored
                    item.delete();
                }
            } else {
                String rel = item.getAbsolutePath().substring(rootPath.length() + 1).replace('\\', '/');
                if (!keepSet.contains(rel)) {
                    //noinspection ResultOfMethodCallIgnored
                    item.delete();
                }
            }
        }
    }

    /**
     * Serves an installed course file from Android internal storage.
     * For on-demand audio shards (.json.gz) that weren't pre-downloaded, transparently
     * fetches & caches them from the Cloudflare R2 API on first request.
     */
    @Nullable
    public WebResourceResponse resolveCourseFile(
            @NonNull String rawCourseId,
            @NonNull String rawRelPath,
            @Nullable String apiBase,
            @NonNull String appHost
    ) {
        String courseId = sanitizeCourseId(rawCourseId);
        if (courseId.isEmpty()) return null;

        String relPath = rawRelPath.isEmpty() || rawRelPath.endsWith("/")
                ? rawRelPath + "index.html"
                : rawRelPath;
        relPath = normalizeRelPath(relPath);
        if (relPath == null) return null;

        File courseDir = getCourseDir(courseId);
        File target = resolveSafeChild(courseDir, relPath);
        if (target == null) return null;

        // On-demand fallback for optional audio shards when user chose Core-only install
        if (!target.isFile() && relPath.endsWith(".json.gz") && apiBase != null && !apiBase.isEmpty()) {
            try {
                String url = apiBase.replaceAll("/+$", "") + "/api/content/"
                        + URLEncoder.encode(courseId, "UTF-8") + "/" + encodeUrlPath(relPath);
                downloadFileWithSha256(url, target, "", null);
            } catch (Exception e) {
                Log.w(TAG, "On-demand fetch failed for " + courseId + "/" + relPath + ": " + e.getMessage());
            }
        }

        if (!target.isFile()) {
            Log.w(TAG, "Course asset not found on disk: " + courseId + "/" + relPath);
            return null;
        }

        try {
            Map<String, String> headers = new HashMap<>();
            headers.put("Access-Control-Allow-Origin", "https://" + appHost);
            headers.put("Cache-Control", relPath.endsWith(".html") ? "no-cache" : "public, max-age=31536000");
            headers.put("Content-Length", String.valueOf(target.length()));
            String mime = guessMimeType(relPath);
            String encoding = mime.startsWith("text/") || mime.contains("javascript") || mime.contains("json")
                    ? "utf-8" : null;
            return new WebResourceResponse(mime, encoding, 200, "OK", headers, new FileInputStream(target));
        } catch (IOException e) {
            Log.e(TAG, "Failed opening course asset " + target + ": " + e.getMessage());
            return null;
        }
    }

    private interface ByteProgress {
        void onBytes(long bytesRead);
    }

    private long downloadFileWithSha256(
            @NonNull String urlStr,
            @NonNull File target,
            @NonNull String expectedSha256,
            @Nullable ByteProgress progress
    ) throws Exception {
        File parent = target.getParentFile();
        if (parent != null && !parent.exists() && !parent.mkdirs()) {
            throw new IOException("Failed to create parent dir: " + parent);
        }

        Exception lastErr = null;
        for (int attempt = 1; attempt <= 2; attempt++) {
            File tmp = new File(target.getParentFile(), target.getName() + ".tmp");
            HttpURLConnection conn = null;
            try {
                conn = (HttpURLConnection) new URL(urlStr).openConnection();
                conn.setRequestMethod("GET");
                conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
                conn.setReadTimeout(READ_TIMEOUT_MS);
                conn.setInstanceFollowRedirects(true);
                int code = conn.getResponseCode();
                if (code < 200 || code >= 300) {
                    throw new IOException("HTTP " + code + " עבור " + target.getName());
                }

                MessageDigest md = expectedSha256.isEmpty() ? null : MessageDigest.getInstance("SHA-256");
                long total = 0L;
                try (InputStream in = new BufferedInputStream(conn.getInputStream(), 32768);
                     FileOutputStream out = new FileOutputStream(tmp)) {
                    byte[] buf = new byte[32768];
                    int n;
                    while ((n = in.read(buf)) != -1) {
                        if (cancelled.get()) {
                            throw new IOException("ההורדה בוטלה");
                        }
                        out.write(buf, 0, n);
                        if (md != null) md.update(buf, 0, n);
                        total += n;
                        if (progress != null) progress.onBytes(total);
                    }
                }

                if (md != null) {
                    String actualHash = bytesToHex(md.digest());
                    if (!expectedSha256.equalsIgnoreCase(actualHash)) {
                        //noinspection ResultOfMethodCallIgnored
                        tmp.delete();
                        throw new IOException("אימות SHA-256 נכשל עבור " + target.getName());
                    }
                }

                if (target.exists()) {
                    //noinspection ResultOfMethodCallIgnored
                    target.delete();
                }
                if (!tmp.renameTo(target)) {
                    throw new IOException("שמירת הקובץ נכשלה: " + target.getName());
                }
                return total;
            } catch (Exception e) {
                lastErr = e;
                //noinspection ResultOfMethodCallIgnored
                tmp.delete();
                if (cancelled.get()) throw e;
            } finally {
                if (conn != null) conn.disconnect();
            }
        }
        throw lastErr != null ? lastErr : new IOException("הורדת הקובץ נכשלה");
    }

    @NonNull
    private String fetchText(@NonNull String urlStr) throws IOException {
        HttpURLConnection conn = null;
        try {
            conn = (HttpURLConnection) new URL(urlStr).openConnection();
            conn.setRequestMethod("GET");
            conn.setConnectTimeout(CONNECT_TIMEOUT_MS);
            conn.setReadTimeout(READ_TIMEOUT_MS);
            int code = conn.getResponseCode();
            if (code < 200 || code >= 300) {
                throw new IOException("שגיאת שרת (" + code + ") בטעינת מניפסט הקורס");
            }
            try (InputStream in = conn.getInputStream();
                 ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
                byte[] buf = new byte[8192];
                int n;
                while ((n = in.read(buf)) != -1) baos.write(buf, 0, n);
                return new String(baos.toByteArray(), StandardCharsets.UTF_8);
            }
        } finally {
            if (conn != null) conn.disconnect();
        }
    }

    @Nullable
    private static String normalizeRelPath(@NonNull String p) {
        String s = p.replace('\\', '/').replaceAll("^/+", "");
        if (s.isEmpty() || s.contains("..")) return null;
        return s;
    }

    @Nullable
    private static File resolveSafeChild(@NonNull File parentDir, @NonNull String relPath) {
        try {
            File child = new File(parentDir, relPath);
            String baseCanonical = parentDir.getCanonicalPath();
            String childCanonical = child.getCanonicalPath();
            if (!childCanonical.startsWith(baseCanonical + File.separator) && !childCanonical.equals(baseCanonical)) {
                return null;
            }
            return child;
        } catch (IOException e) {
            return null;
        }
    }

    @NonNull
    private static String encodeUrlPath(@NonNull String relPath) throws IOException {
        String[] parts = relPath.split("/");
        StringBuilder sb = new StringBuilder();
        for (int i = 0; i < parts.length; i++) {
            if (i > 0) sb.append('/');
            sb.append(URLEncoder.encode(parts[i], "UTF-8").replace("+", "%20"));
        }
        return sb.toString();
    }

    @NonNull
    private static String readTextFile(@NonNull File f) throws IOException {
        try (FileInputStream fis = new FileInputStream(f);
             ByteArrayOutputStream baos = new ByteArrayOutputStream()) {
            byte[] buf = new byte[8192];
            int n;
            while ((n = fis.read(buf)) != -1) baos.write(buf, 0, n);
            return new String(baos.toByteArray(), StandardCharsets.UTF_8);
        }
    }

    @NonNull
    private static String computeSha256(@NonNull File f) throws Exception {
        MessageDigest md = MessageDigest.getInstance("SHA-256");
        try (InputStream in = new BufferedInputStream(new FileInputStream(f), 32768)) {
            byte[] buf = new byte[32768];
            int n;
            while ((n = in.read(buf)) != -1) md.update(buf, 0, n);
        }
        return bytesToHex(md.digest());
    }

    @NonNull
    private static String bytesToHex(@NonNull byte[] bytes) {
        StringBuilder sb = new StringBuilder(bytes.length * 2);
        for (byte b : bytes) {
            sb.append(Character.forDigit((b >> 4) & 0xF, 16));
            sb.append(Character.forDigit(b & 0xF, 16));
        }
        return sb.toString();
    }

    private static boolean deleteRecursively(@Nullable File f) {
        if (f == null || !f.exists()) return true;
        if (f.isDirectory()) {
            File[] children = f.listFiles();
            if (children != null) {
                for (File c : children) deleteRecursively(c);
            }
        }
        return f.delete();
    }

    @NonNull
    private static String guessMimeType(@NonNull String path) {
        String lower = path.toLowerCase();
        if (lower.endsWith(".json.gz") || lower.endsWith(".gz")) return "application/gzip";
        if (lower.endsWith(".html") || lower.endsWith(".htm")) return "text/html";
        if (lower.endsWith(".js") || lower.endsWith(".mjs")) return "application/javascript";
        if (lower.endsWith(".css")) return "text/css";
        if (lower.endsWith(".json")) return "application/json";
        if (lower.endsWith(".webmanifest")) return "application/manifest+json";
        if (lower.endsWith(".png")) return "image/png";
        if (lower.endsWith(".jpg") || lower.endsWith(".jpeg")) return "image/jpeg";
        if (lower.endsWith(".webp")) return "image/webp";
        if (lower.endsWith(".svg")) return "image/svg+xml";
        if (lower.endsWith(".mp3")) return "audio/mpeg";
        if (lower.endsWith(".woff2")) return "font/woff2";
        return "application/octet-stream";
    }
}
