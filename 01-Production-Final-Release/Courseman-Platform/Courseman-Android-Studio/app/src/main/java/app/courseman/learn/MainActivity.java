package app.courseman.learn;

import android.Manifest;
import android.annotation.SuppressLint;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
import android.provider.CalendarContract;
import android.speech.tts.TextToSpeech;
import android.speech.tts.UtteranceProgressListener;
import android.util.Log;
import android.view.View;
import android.view.ViewGroup;
import android.webkit.ConsoleMessage;
import android.webkit.JavascriptInterface;
import android.webkit.WebChromeClient;
import android.webkit.WebResourceError;
import android.webkit.WebResourceRequest;
import android.webkit.WebResourceResponse;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.webkit.WebViewClient;
import android.widget.FrameLayout;
import android.widget.Toast;

import androidx.activity.EdgeToEdge;
import androidx.activity.OnBackPressedCallback;
import androidx.activity.SystemBarStyle;
import androidx.annotation.NonNull;
import androidx.annotation.Nullable;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.app.ActivityCompat;
import androidx.core.content.ContextCompat;
import androidx.core.graphics.Insets;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.ServiceWorkerClientCompat;
import androidx.webkit.ServiceWorkerControllerCompat;
import androidx.webkit.WebViewAssetLoader;
import androidx.webkit.WebViewFeature;

import org.json.JSONObject;

import java.util.Locale;

public class MainActivity extends AppCompatActivity {

    private static final String TAG = "Courseman";
    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String COURSES_PATH_PREFIX = "/assets/public/courses/";
    private static final String APP_START_URL = "https://" + APP_HOST + "/assets/public/index.html";
    private static final String DEFAULT_API_BASE = "https://courseman-api.7267134.workers.dev";
    private static final int REQ_POST_NOTIFICATIONS = 9001;

    private FrameLayout rootContainer;
    private WebView webView;
    private WebViewAssetLoader assetLoader;
    private OtaPackEngine otaEngine;

    private volatile String activeApiBase = DEFAULT_API_BASE;
    private View fullscreenView;
    private WebChromeClient.CustomViewCallback fullscreenCallback;

    private TextToSpeech tts;
    private volatile boolean ttsReady = false;
    private long lastBackPressMs = 0L;
    private int lastTopInsetDp = 0;
    private int lastBottomInsetDp = 0;

    @SuppressLint("SetJavaScriptEnabled")
    @Override
    protected void onCreate(@Nullable Bundle savedInstanceState) {
        SplashScreen.installSplashScreen(this);
        EdgeToEdge.enable(
                this,
                SystemBarStyle.light(Color.TRANSPARENT, Color.TRANSPARENT),
                SystemBarStyle.dark(Color.parseColor("#0F172A"))
        );
        super.onCreate(savedInstanceState);

        rootContainer = new FrameLayout(this);
        rootContainer.setBackgroundColor(Color.parseColor("#F1F5F9"));
        setContentView(rootContainer);

        otaEngine = new OtaPackEngine(this);
        initNativeTts();

        assetLoader = new WebViewAssetLoader.Builder()
                .setDomain(APP_HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        if (WebViewFeature.isFeatureSupported(WebViewFeature.SERVICE_WORKER_BASIC_USAGE)) {
            ServiceWorkerControllerCompat.getInstance().setServiceWorkerClient(new ServiceWorkerClientCompat() {
                @Nullable
                @Override
                public WebResourceResponse shouldInterceptRequest(@NonNull WebResourceRequest request) {
                    Uri uri = request.getUrl();
                    if (uri != null && APP_HOST.equals(uri.getHost())) {
                        return resolveHostRequest(uri);
                    }
                    return null;
                }
            });
        }

        if (BuildConfig.DEBUG) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#F1F5F9"));
        webView.setLayoutParams(new FrameLayout.LayoutParams(
                ViewGroup.LayoutParams.MATCH_PARENT,
                ViewGroup.LayoutParams.MATCH_PARENT
        ));
        rootContainer.addView(webView);

        WebSettings settings = webView.getSettings();
        settings.setJavaScriptEnabled(true);
        settings.setDomStorageEnabled(true);
        settings.setDatabaseEnabled(true);
        settings.setMediaPlaybackRequiresUserGesture(false);
        settings.setAllowFileAccess(false);
        settings.setAllowContentAccess(true);
        settings.setSupportZoom(false);
        settings.setBuiltInZoomControls(false);
        settings.setDisplayZoomControls(false);
        settings.setLoadWithOverviewMode(true);
        settings.setUseWideViewPort(true);
        settings.setMixedContentMode(WebSettings.MIXED_CONTENT_NEVER_ALLOW);

        webView.addJavascriptInterface(new CoursemanNativeBridge(), "CoursemanNative");
        // Keep native TTS/Haptics interface name expected by modular course packs
        webView.addJavascriptInterface(new OpenUNativeBridge(), "OpenUNative");

        webView.setWebViewClient(new WebViewClient() {
            @Nullable
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri != null && APP_HOST.equals(uri.getHost())) {
                    return resolveHostRequest(uri);
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                if (APP_HOST.equals(uri.getHost())) {
                    return false;
                }
                String scheme = uri.getScheme();
                if ("http".equalsIgnoreCase(scheme) || "https".equalsIgnoreCase(scheme) || "mailto".equalsIgnoreCase(scheme)) {
                    try {
                        startActivity(new Intent(Intent.ACTION_VIEW, uri));
                    } catch (Exception ignored) {
                    }
                    return true;
                }
                return false;
            }

            @Override
            public void onPageFinished(WebView view, String url) {
                super.onPageFinished(view, url);
                Log.i(TAG, "WebView onPageFinished: " + url);
                pushSafeInsetsToJs();
                if (url != null && url.contains(COURSES_PATH_PREFIX)) {
                    injectCourseShellBridge(url);
                }
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && error != null && request != null) {
                    Log.e(TAG, "WebView error (" + request.getUrl() + "): " + error.getDescription());
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                if (consoleMessage != null) {
                    Log.i(TAG, "JS [" + consoleMessage.messageLevel() + "] " + consoleMessage.message()
                            + " (" + consoleMessage.sourceId() + ":" + consoleMessage.lineNumber() + ")");
                }
                return super.onConsoleMessage(consoleMessage);
            }

            @Override
            public void onShowCustomView(View view, CustomViewCallback callback) {
                if (fullscreenView != null) {
                    callback.onCustomViewHidden();
                    return;
                }
                fullscreenView = view;
                fullscreenCallback = callback;
                fullscreenView.setBackgroundColor(Color.BLACK);
                rootContainer.addView(fullscreenView, new FrameLayout.LayoutParams(
                        ViewGroup.LayoutParams.MATCH_PARENT,
                        ViewGroup.LayoutParams.MATCH_PARENT
                ));
                webView.setVisibility(View.GONE);
                setImmersiveSystemBars(true);
            }

            @Override
            public void onHideCustomView() {
                exitFullscreenVideo();
            }
        });

        ViewCompat.setOnApplyWindowInsetsListener(rootContainer, (v, windowInsets) -> {
            Insets sys = windowInsets.getInsets(WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout());
            float density = getResources().getDisplayMetrics().density;
            lastTopInsetDp = Math.round(sys.top / Math.max(1f, density));
            lastBottomInsetDp = Math.round(sys.bottom / Math.max(1f, density));
            pushSafeInsetsToJs();
            return windowInsets;
        });

        getOnBackPressedDispatcher().addCallback(this, new OnBackPressedCallback(true) {
            @Override
            public void handleOnBackPressed() {
                if (fullscreenView != null) {
                    exitFullscreenVideo();
                    return;
                }
                String curUrl = webView != null ? webView.getUrl() : null;
                boolean insideCourse = curUrl != null && curUrl.contains(COURSES_PATH_PREFIX);
                if (insideCourse) {
                    webView.evaluateJavascript(
                            "(function(){if(typeof window.CoursemanCourseBack==='function'&&window.CoursemanCourseBack())return true;var bd=document.getElementById('v11-chapter-picker-backdrop');if(bd&&bd.classList.contains('open')){bd.classList.remove('open');return true;}return (window.OpenU&&typeof window.OpenU.handleNativeBack==='function')?!!window.OpenU.handleNativeBack():false;})()",
                            value -> {
                                if ("true".equals(value)) return;
                                // Return cleanly to the Courseman hub instead of exiting the app
                                webView.loadUrl(APP_START_URL);
                            }
                    );
                    return;
                }

                webView.evaluateJavascript(
                        "(function(){if(window.CoursemanGKUI&&typeof window.CoursemanGKUI.handleBack==='function'&&window.CoursemanGKUI.handleBack())return true;var m1=document.getElementById('cm-auth-modal');if(m1&&!m1.hidden){m1.hidden=true;return true;}var m2=document.getElementById('cm-dl-modal');if(m2&&!m2.hidden){m2.hidden=true;return true;}return false;})()",
                        value -> {
                            if ("true".equals(value)) return;
                            long now = System.currentTimeMillis();
                            if (now - lastBackPressMs < 2000L) {
                                finish();
                            } else {
                                lastBackPressMs = now;
                                Toast.makeText(MainActivity.this, "לחץ שוב ליציאה מקורסמן", Toast.LENGTH_SHORT).show();
                            }
                        }
                );
            }
        });

        webView.loadUrl(APP_START_URL);
    }

    @Nullable
    private WebResourceResponse resolveHostRequest(@NonNull Uri uri) {
        String path = uri.getPath();
        if ("/favicon.ico".equals(path)) {
            return assetLoader.shouldInterceptRequest(Uri.parse("https://" + APP_HOST + "/assets/public/icons/courseman-192.png"));
        }
        if (path != null && path.startsWith(COURSES_PATH_PREFIX)) {
            String rest = path.substring(COURSES_PATH_PREFIX.length());
            int slash = rest.indexOf('/');
            if (slash > 0) {
                String courseId = rest.substring(0, slash);
                String relPath = rest.substring(slash + 1);
                return otaEngine.resolveCourseFile(courseId, relPath, activeApiBase, APP_HOST);
            }
        }
        if (path != null && path.startsWith("/assets/public/")) {
            String relPath = path.substring("/assets/public/".length());
            WebResourceResponse shellResp = otaEngine.resolveShellFile(relPath, BuildConfig.VERSION_CODE, APP_HOST);
            if (shellResp != null) {
                return shellResp;
            }
        }
        return assetLoader.shouldInterceptRequest(uri);
    }

    /**
     * Injects a lightweight Courseman shell bridge into downloaded courses:
     * 1. Floating "חזרה לקורסים" pill to return to the Courseman hub.
     * 2. Automatic Cloudflare D1 progress & XP sync when signed in.
     * 3. Sanitizes legacy stage title text to Courseman branding.
     */
    private void injectCourseShellBridge(@NonNull String url) {
        String rest = url.substring(url.indexOf(COURSES_PATH_PREFIX) + COURSES_PATH_PREFIX.length());
        int slash = rest.indexOf('/');
        String courseId = OtaPackEngine.sanitizeCourseId(slash > 0 ? rest.substring(0, slash) : rest);
        if (courseId.isEmpty()) return;

        String js = "(function(){"
                + "if(window.__coursemanShellBridgeInstalled)return;"
                + "window.__coursemanShellBridgeInstalled=true;"
                + "var cid='" + courseId + "';"
                + "var st=document.getElementById('w8-stage-title');"
                + "if(st && /OpenU/i.test(st.textContent||'')){st.textContent='קורסמן — קורס '+cid;}"
                + "setTimeout(function(){"
                + "  if(window.__coursemanHasNativeHubBtn||document.getElementById('cm-back-hub-pill')||document.getElementById('cmHubHomeBtn'))return;"
                + "  var b=document.createElement('button');"
                + "  b.id='cm-back-hub-pill';"
                + "  b.type='button';"
                + "  b.textContent='🏠 קורסים';"
                + "  b.style.cssText='position:fixed;left:12px;top:calc(var(--cm-safe-top, 12px) + 8px);z-index:9999;background:rgba(15,23,42,0.88);color:#fff;border:1px solid rgba(255,255,255,0.22);border-radius:999px;padding:7px 13px;font-family:system-ui,sans-serif;font-size:13px;font-weight:800;box-shadow:0 6px 18px rgba(0,0,0,0.28);backdrop-filter:blur(8px);cursor:pointer;';"
                + "  b.onclick=function(){if(window.CoursemanNative&&window.CoursemanNative.goHome){window.CoursemanNative.goHome();}else{window.location.href='../../index.html';}};"
                + "  document.body.appendChild(b);"
                + "},450);"
                + "var STORE_V3='courseman_'+cid+'_progress_v3';"
                + "var LEGACY_STORE=(cid==='20940')?'courseman_20940_progress_v2':'openu_quest_v12_unified_progress';"
                + "function activeStore(){return localStorage.getItem(STORE_V3)!=null?STORE_V3:(localStorage.getItem(LEGACY_STORE)!=null?LEGACY_STORE:STORE_V3);}"
                + "function getTotalNodes(){try{var c=window.__COURSEMAN__&&window.__COURSEMAN__.course;if(c&&Array.isArray(c.chapters)){return c.chapters.reduce(function(a,ch){return a+(ch.subchapters?ch.subchapters.length:0)+1;},0);}}catch(_){}return (cid==='20940')?57:71;}"
                + "var lastSyncedXp=0;"
                + "try{var initRaw=localStorage.getItem(activeStore());if(initRaw){lastSyncedXp=Number((JSON.parse(initRaw)||{}).xp)||0;}}catch(_){}"
                + "var syncTimer=null;"
                + "function syncToCloud(){"
                + "  try{"
                + "    var token=localStorage.getItem('courseman_jwt_token');"
                + "    var api=(localStorage.getItem('courseman_api_base')||'" + DEFAULT_API_BASE + "').replace(/\\/+$/,'');"
                + "    if(!token||!api)return;"
                + "    var raw=localStorage.getItem(activeStore());if(!raw)return;"
                + "    var stObj=JSON.parse(raw)||{};"
                + "    var xp=Math.max(0,Math.round(Number(stObj.xp)||0));"
                + "    var deltaXp=Math.max(0,xp-lastSyncedXp);"
                + "    lastSyncedXp=Math.max(lastSyncedXp,xp);"
                + "    var streakDays=Math.max(1,Math.round(Number(stObj.streak)||1));"
                + "    var totAtt=Number(stObj.totalAttempts)||0;"
                + "    var accPct=totAtt>0?Math.round((Number(stObj.correctCount)||0)/totAtt*1000)/10:0;"
                + "    var nodeMap=stObj.completedNodes||stObj.completedTopics||{};"
                + "    var topics=(nodeMap&&typeof nodeMap==='object')?Object.keys(nodeMap).filter(function(k){return nodeMap[k];}):[];"
                + "    fetch(api+'/api/progress/'+encodeURIComponent(cid),{"
                + "      method:'PUT',"
                + "      headers:{'Content-Type':'application/json','Authorization':'Bearer '+token},"
                + "      body:JSON.stringify({xp:xp,deltaXp:deltaXp,streakDays:streakDays,nodesCompleted:topics.length,totalNodes:getTotalNodes(),accuracyPct:accPct,stateJson:raw})"
                + "    }).catch(function(){});"
                + "  }catch(_){}"
                + "}"
                + "var origSet=Storage.prototype.setItem;"
                + "Storage.prototype.setItem=function(k,v){"
                + "  origSet.apply(this,arguments);"
                + "  if(k===STORE_V3||k===LEGACY_STORE){clearTimeout(syncTimer);syncTimer=setTimeout(syncToCloud,1800);}"
                + "};"
                + "setTimeout(function(){"
                + "  try{"
                + "    var token=localStorage.getItem('courseman_jwt_token');"
                + "    var api=(localStorage.getItem('courseman_api_base')||'" + DEFAULT_API_BASE + "').replace(/\\/+$/,'');"
                + "    if(!token||!api)return;"
                + "    fetch(api+'/api/progress/'+encodeURIComponent(cid),{headers:{'Authorization':'Bearer '+token}})"
                + "      .then(function(r){return r.ok?r.json():null;})"
                + "      .then(function(d){"
                + "        if(!d||!d.progress||!d.progress.state_json)return;"
                + "        var remote=JSON.parse(d.progress.state_json||'{}');"
                + "        var key=activeStore();"
                + "        var local=JSON.parse(localStorage.getItem(key)||'{}');"
                + "        if((Number(remote.xp)||0)>(Number(local.xp)||0)){"
                + "          origSet.call(localStorage,key,JSON.stringify(remote));"
                + "          lastSyncedXp=Number(remote.xp)||0;"
                + "        }"
                + "      }).catch(function(){});"
                + "  }catch(_){}"
                + "},900);"
                + "})();";

        webView.post(() -> {
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    private void pushSafeInsetsToJs() {
        if (webView == null) return;
        final String js = "(function(){"
                + "var root=document.documentElement;"
                + "if(root&&root.style){"
                + "root.style.setProperty('--cm-safe-top','" + lastTopInsetDp + "px');"
                + "root.style.setProperty('--cm-safe-bottom','" + lastBottomInsetDp + "px');"
                + "root.style.setProperty('--openu-safe-top','" + lastTopInsetDp + "px');"
                + "root.style.setProperty('--openu-safe-bottom','" + lastBottomInsetDp + "px');"
                + "}"
                + "if(window.__cmSetSafeInsets){window.__cmSetSafeInsets(" + lastTopInsetDp + "," + lastBottomInsetDp + ");}"
                + "if(window.__openuSetSafeInsets){window.__openuSetSafeInsets(" + lastTopInsetDp + "," + lastBottomInsetDp + ");}"
                + "})();";
        webView.post(() -> {
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    private void emitToJs(@NonNull String fnName, @NonNull JSONObject payload) {
        final String js = "if(window." + fnName + "){window." + fnName + "(" + payload.toString() + ");}";
        runOnUiThread(() -> {
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    private void setImmersiveSystemBars(boolean hidden) {
        WindowInsetsControllerCompat controller = WindowCompat.getInsetsController(getWindow(), getWindow().getDecorView());
        if (controller == null) return;
        if (hidden) {
            controller.hide(WindowInsetsCompat.Type.systemBars());
            controller.setSystemBarsBehavior(WindowInsetsControllerCompat.BEHAVIOR_SHOW_TRANSIENT_BARS_BY_SWIPE);
        } else {
            controller.show(WindowInsetsCompat.Type.systemBars());
        }
    }

    private void exitFullscreenVideo() {
        if (fullscreenView == null) return;
        rootContainer.removeView(fullscreenView);
        fullscreenView = null;
        if (fullscreenCallback != null) {
            fullscreenCallback.onCustomViewHidden();
            fullscreenCallback = null;
        }
        webView.setVisibility(View.VISIBLE);
        setImmersiveSystemBars(false);
    }

    private void initNativeTts() {
        try {
            tts = new TextToSpeech(getApplicationContext(), status -> {
                if (status == TextToSpeech.SUCCESS && tts != null) {
                    int res = tts.setLanguage(Locale.forLanguageTag("he-IL"));
                    if (res == TextToSpeech.LANG_MISSING_DATA || res == TextToSpeech.LANG_NOT_SUPPORTED) {
                        res = tts.setLanguage(Locale.forLanguageTag("iw-IL"));
                    }
                    ttsReady = (res != TextToSpeech.LANG_MISSING_DATA && res != TextToSpeech.LANG_NOT_SUPPORTED);
                    tts.setOnUtteranceProgressListener(new UtteranceProgressListener() {
                        @Override
                        public void onStart(String utteranceId) {
                            emitNativeTtsEvent(utteranceId, "start");
                        }

                        @Override
                        public void onDone(String utteranceId) {
                            emitNativeTtsEvent(utteranceId, "end");
                        }

                        @Override
                        public void onError(String utteranceId) {
                            emitNativeTtsEvent(utteranceId, "error");
                        }
                    });
                }
            });
        } catch (Exception ignored) {
            ttsReady = false;
        }
    }

    private void emitNativeTtsEvent(String utteranceId, String evtType) {
        if (webView == null || utteranceId == null) return;
        final String safeId = utteranceId.replace("'", "");
        final String js = "if(window.__openuNativeTtsEvent){window.__openuNativeTtsEvent('" + safeId + "','" + evtType + "');}";
        runOnUiThread(() -> {
            if (webView != null) webView.evaluateJavascript(js, null);
        });
    }

    @SuppressWarnings("deprecation")
    private void performHaptic(String style) {
        try {
            Vibrator vibrator;
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
                VibratorManager vm = (VibratorManager) getSystemService(Context.VIBRATOR_MANAGER_SERVICE);
                vibrator = vm != null ? vm.getDefaultVibrator() : null;
            } else {
                vibrator = (Vibrator) getSystemService(Context.VIBRATOR_SERVICE);
            }
            if (vibrator == null || !vibrator.hasVibrator()) return;

            long ms = 14L;
            int amp = 75;
            if ("success".equals(style)) {
                ms = 26L;
                amp = 140;
            } else if ("error".equals(style)) {
                ms = 42L;
                amp = 190;
            } else if ("medium".equals(style)) {
                ms = 22L;
                amp = 120;
            }

            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.O) {
                vibrator.vibrate(VibrationEffect.createOneShot(ms, amp));
            } else {
                vibrator.vibrate(ms);
            }
        } catch (Exception ignored) {
        }
    }

    public final class CoursemanNativeBridge {
        @JavascriptInterface
        public String listInstalledCourses() {
            return otaEngine.listInstalledCoursesJson();
        }

        @JavascriptInterface
        public void setApiBase(String apiBase) {
            if (apiBase != null && !apiBase.trim().isEmpty()) {
                activeApiBase = apiBase.trim().replaceAll("/+$", "");
            }
        }

        @JavascriptInterface
        public void installOrUpdateCourse(String apiBase, String courseId, boolean includeAudio) {
            String effectiveApi = (apiBase != null && !apiBase.trim().isEmpty()) ? apiBase.trim() : activeApiBase;
            activeApiBase = effectiveApi.replaceAll("/+$", "");
            otaEngine.installOrUpdateCourse(activeApiBase, courseId, includeAudio, new OtaPackEngine.DownloadListener() {
                @Override
                public void onProgress(String cid, String phase, int pct, String text) {
                    try {
                        JSONObject o = new JSONObject();
                        o.put("courseId", cid);
                        o.put("phase", phase);
                        o.put("pct", pct);
                        o.put("text", text);
                        emitToJs("__cmNativeDownloadProgress", o);
                    } catch (Exception ignored) {
                    }
                }

                @Override
                public void onComplete(String cid, boolean updated, String version, int downloadedCount, long downloadedBytes) {
                    runOnUiThread(() -> {
                        if (webView != null) webView.clearCache(true);
                    });
                    try {
                        JSONObject o = new JSONObject();
                        o.put("courseId", cid);
                        o.put("updated", updated);
                        o.put("version", version);
                        o.put("downloadedCount", downloadedCount);
                        o.put("downloadedBytes", downloadedBytes);
                        emitToJs("__cmNativeDownloadDone", o);
                    } catch (Exception ignored) {
                    }
                }

                @Override
                public void onError(String cid, String errorMessage) {
                    try {
                        JSONObject o = new JSONObject();
                        o.put("courseId", cid);
                        o.put("error", errorMessage);
                        emitToJs("__cmNativeDownloadError", o);
                    } catch (Exception ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public void cancelDownload() {
            otaEngine.cancelActiveDownload();
        }

        @JavascriptInterface
        public boolean removeCourse(String courseId) {
            runOnUiThread(() -> {
                if (webView != null) webView.clearCache(true);
            });
            return otaEngine.removeCourse(courseId);
        }

        @JavascriptInterface
        public void goHome() {
            runOnUiThread(() -> {
                if (webView != null) webView.loadUrl(APP_START_URL);
            });
        }

        @JavascriptInterface
        public void exitCourse() {
            goHome();
        }

        @JavascriptInterface
        public void haptic(String style) {
            runOnUiThread(() -> performHaptic(style));
        }

        @JavascriptInterface
        public void scheduleDailyReminder(String courseId, String courseTitle, int hour, int minute, boolean enabled) {
            runOnUiThread(() -> {
                if (enabled && Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.POST_NOTIFICATIONS)
                            != PackageManager.PERMISSION_GRANTED) {
                        ActivityCompat.requestPermissions(
                                MainActivity.this,
                                new String[]{Manifest.permission.POST_NOTIFICATIONS},
                                REQ_POST_NOTIFICATIONS
                        );
                    }
                }
                StudyReminderReceiver.scheduleOrCancel(MainActivity.this, courseId, courseTitle, hour, minute, enabled);
                String msg = enabled
                        ? String.format(Locale.US, "🔔 תזכורת יומית הופעלה לשעה %02d:%02d", hour, minute)
                        : "🔕 התזכורת היומית בוטלה";
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show();
            });
        }

        @JavascriptInterface
        public void openCalendarReminder(String title, String description, int hour, int minute, int durationMin, int daysCount) {
            runOnUiThread(() -> {
                try {
                    java.util.Calendar cal = java.util.Calendar.getInstance();
                    cal.set(java.util.Calendar.HOUR_OF_DAY, Math.max(0, Math.min(23, hour)));
                    cal.set(java.util.Calendar.MINUTE, Math.max(0, Math.min(59, minute)));
                    cal.set(java.util.Calendar.SECOND, 0);
                    long startMs = cal.getTimeInMillis();
                    long endMs = startMs + Math.max(10, durationMin) * 60_000L;
                    Intent intent = new Intent(Intent.ACTION_INSERT)
                            .setData(CalendarContract.Events.CONTENT_URI)
                            .putExtra(CalendarContract.Events.TITLE, title != null ? title : "קורסמן — זמן למידה יומי")
                            .putExtra(CalendarContract.Events.DESCRIPTION, description != null ? description : "")
                            .putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, startMs)
                            .putExtra(CalendarContract.EXTRA_EVENT_END_TIME, endMs)
                            .putExtra(CalendarContract.Events.RRULE, "FREQ=DAILY;COUNT=" + Math.max(1, daysCount));
                    startActivity(intent);
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "לא נמצאה אפליקציית יומן במכשיר", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void installOrUpdateShell(String apiBase) {
            String effectiveApi = (apiBase != null && !apiBase.trim().isEmpty()) ? apiBase.trim() : activeApiBase;
            activeApiBase = effectiveApi.replaceAll("/+$", "");
            otaEngine.installOrUpdateShell(activeApiBase, new OtaPackEngine.DownloadListener() {
                @Override
                public void onProgress(String id, String phase, int pct, String text) {
                    try {
                        JSONObject o = new JSONObject();
                        o.put("phase", phase);
                        o.put("pct", pct);
                        o.put("text", text);
                        emitToJs("__cmShellUpdateProgress", o);
                    } catch (Exception ignored) {
                    }
                }

                @Override
                public void onComplete(String id, boolean updated, String version, int downloadedCount, long downloadedBytes) {
                    runOnUiThread(() -> {
                        if (webView != null) webView.clearCache(true);
                    });
                    try {
                        JSONObject o = new JSONObject();
                        o.put("updated", updated);
                        o.put("version", version);
                        o.put("downloadedCount", downloadedCount);
                        o.put("downloadedBytes", downloadedBytes);
                        emitToJs("__cmShellUpdateDone", o);
                    } catch (Exception ignored) {
                    }
                }

                @Override
                public void onError(String id, String errorMessage) {
                    try {
                        JSONObject o = new JSONObject();
                        o.put("error", errorMessage);
                        emitToJs("__cmShellUpdateError", o);
                    } catch (Exception ignored) {
                    }
                }
            });
        }

        @JavascriptInterface
        public void reloadApp() {
            runOnUiThread(() -> {
                if (webView != null) {
                    webView.clearCache(true);
                    webView.loadUrl(APP_START_URL + "?ota=" + System.currentTimeMillis());
                }
            });
        }

        @JavascriptInterface
        public boolean resetShellUpdate() {
            boolean ok = otaEngine.resetShellUpdate();
            reloadApp();
            return ok;
        }

        @JavascriptInterface
        public String getAppInfo() {
            try {
                JSONObject o = new JSONObject();
                o.put("appId", BuildConfig.APPLICATION_ID);
                o.put("versionName", BuildConfig.VERSION_NAME);
                o.put("versionCode", BuildConfig.VERSION_CODE);
                JSONObject shell = otaEngine.getActiveShellMeta(BuildConfig.VERSION_CODE);
                o.put("shellVersion", shell != null ? shell.optString("shellVersion", BuildConfig.VERSION_NAME) : BuildConfig.VERSION_NAME);
                o.put("shellBuild", shell != null ? shell.optInt("shellBuild", BuildConfig.VERSION_CODE) : BuildConfig.VERSION_CODE);
                o.put("hasOtaShell", shell != null);
                o.put("supportsShellOta", true);
                o.put("sdkInt", Build.VERSION.SDK_INT);
                o.put("isNativeAndroid", true);
                o.put("otaEngine", "filesystem_v2_shell_ota");
                return o.toString();
            } catch (Exception e) {
                return "{\"isNativeAndroid\":true,\"supportsShellOta\":true}";
            }
        }
    }

    public final class OpenUNativeBridge {
        @JavascriptInterface
        public boolean isTtsReady() {
            return ttsReady;
        }

        @JavascriptInterface
        public void speak(String utteranceId, String text, float rate, float pitch) {
            if (tts == null || !ttsReady || text == null || text.trim().isEmpty()) {
                emitNativeTtsEvent(utteranceId, "error");
                return;
            }
            try {
                tts.setSpeechRate(Math.max(0.65f, Math.min(1.5f, rate)));
                tts.setPitch(Math.max(0.75f, Math.min(1.3f, pitch)));
                Bundle params = new Bundle();
                params.putString(TextToSpeech.Engine.KEY_PARAM_UTTERANCE_ID, utteranceId);
                tts.speak(text, TextToSpeech.QUEUE_FLUSH, params, utteranceId);
            } catch (Exception e) {
                emitNativeTtsEvent(utteranceId, "error");
            }
        }

        @JavascriptInterface
        public void stopSpeaking() {
            if (tts != null) {
                try {
                    tts.stop();
                } catch (Exception ignored) {
                }
            }
        }

        @JavascriptInterface
        public void haptic(String style) {
            runOnUiThread(() -> performHaptic(style));
        }

        @JavascriptInterface
        public void scheduleDailyReminder(String courseId, String courseTitle, int hour, int minute, boolean enabled) {
            runOnUiThread(() -> {
                if (enabled && Build.VERSION.SDK_INT >= Build.VERSION_CODES.TIRAMISU) {
                    if (ContextCompat.checkSelfPermission(MainActivity.this, Manifest.permission.POST_NOTIFICATIONS)
                            != PackageManager.PERMISSION_GRANTED) {
                        ActivityCompat.requestPermissions(
                                MainActivity.this,
                                new String[]{Manifest.permission.POST_NOTIFICATIONS},
                                REQ_POST_NOTIFICATIONS
                        );
                    }
                }
                StudyReminderReceiver.scheduleOrCancel(MainActivity.this, courseId, courseTitle, hour, minute, enabled);
                String msg = enabled
                        ? String.format(Locale.US, "🔔 תזכורת יומית הופעלה לשעה %02d:%02d", hour, minute)
                        : "🔕 התזכורת היומית בוטלה";
                Toast.makeText(MainActivity.this, msg, Toast.LENGTH_SHORT).show();
            });
        }

        @JavascriptInterface
        public void openCalendarReminder(String title, String description, int hour, int minute, int durationMin, int daysCount) {
            runOnUiThread(() -> {
                try {
                    java.util.Calendar cal = java.util.Calendar.getInstance();
                    cal.set(java.util.Calendar.HOUR_OF_DAY, Math.max(0, Math.min(23, hour)));
                    cal.set(java.util.Calendar.MINUTE, Math.max(0, Math.min(59, minute)));
                    cal.set(java.util.Calendar.SECOND, 0);
                    long startMs = cal.getTimeInMillis();
                    long endMs = startMs + Math.max(10, durationMin) * 60_000L;
                    Intent intent = new Intent(Intent.ACTION_INSERT)
                            .setData(CalendarContract.Events.CONTENT_URI)
                            .putExtra(CalendarContract.Events.TITLE, title != null ? title : "קורסמן — זמן למידה יומי")
                            .putExtra(CalendarContract.Events.DESCRIPTION, description != null ? description : "")
                            .putExtra(CalendarContract.EXTRA_EVENT_BEGIN_TIME, startMs)
                            .putExtra(CalendarContract.EXTRA_EVENT_END_TIME, endMs)
                            .putExtra(CalendarContract.Events.RRULE, "FREQ=DAILY;COUNT=" + Math.max(1, daysCount));
                    startActivity(intent);
                } catch (Exception e) {
                    Toast.makeText(MainActivity.this, "לא נמצאה אפליקציית יומן במכשיר", Toast.LENGTH_SHORT).show();
                }
            });
        }

        @JavascriptInterface
        public void shareText(String title, String text) {
            runOnUiThread(() -> {
                try {
                    Intent sendIntent = new Intent(Intent.ACTION_SEND);
                    sendIntent.setType("text/plain");
                    sendIntent.putExtra(Intent.EXTRA_SUBJECT, title != null ? title : "קורסמן — Courseman");
                    sendIntent.putExtra(Intent.EXTRA_TEXT, text != null ? text : "");
                    startActivity(Intent.createChooser(sendIntent, title != null ? title : "שיתוף מקורסמן"));
                } catch (Exception ignored) {
                }
            });
        }

        @JavascriptInterface
        public String getAppInfo() {
            try {
                JSONObject o = new JSONObject();
                o.put("appId", BuildConfig.APPLICATION_ID);
                o.put("versionName", BuildConfig.VERSION_NAME);
                o.put("versionCode", BuildConfig.VERSION_CODE);
                o.put("sdkInt", Build.VERSION.SDK_INT);
                o.put("isNativeAndroid", true);
                o.put("ttsReady", ttsReady);
                return o.toString();
            } catch (Exception e) {
                return "{\"isNativeAndroid\":true}";
            }
        }
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (tts != null) {
            try {
                tts.stop();
            } catch (Exception ignored) {
            }
        }
        if (webView != null) {
            webView.onPause();
        }
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webView != null) {
            webView.onResume();
        }
    }

    @Override
    protected void onDestroy() {
        if (otaEngine != null) {
            otaEngine.shutdown();
        }
        if (tts != null) {
            try {
                tts.stop();
                tts.shutdown();
            } catch (Exception ignored) {
            }
            tts = null;
        }
        if (webView != null) {
            rootContainer.removeView(webView);
            webView.destroy();
            webView = null;
        }
        super.onDestroy();
    }
}
