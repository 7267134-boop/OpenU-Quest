package il.ac.openu.quest;

import android.annotation.SuppressLint;
import android.content.Context;
import android.content.Intent;
import android.content.res.AssetFileDescriptor;
import android.graphics.Color;
import android.net.Uri;
import android.os.Build;
import android.os.Bundle;
import android.os.VibrationEffect;
import android.os.Vibrator;
import android.os.VibratorManager;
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
import androidx.core.graphics.Insets;
import androidx.core.splashscreen.SplashScreen;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.core.view.WindowInsetsControllerCompat;
import androidx.webkit.WebViewAssetLoader;

import org.json.JSONObject;

import java.io.FileInputStream;
import java.io.IOException;
import java.io.InputStream;
import java.util.HashMap;
import java.util.Locale;
import java.util.Map;

public class MainActivity extends AppCompatActivity {

    private static final String APP_HOST = "appassets.androidplatform.net";
    private static final String APP_START_URL = "https://" + APP_HOST + "/assets/public/index.html";

    private FrameLayout rootContainer;
    private WebView webView;
    private WebViewAssetLoader assetLoader;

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

        initNativeTts();

        assetLoader = new WebViewAssetLoader.Builder()
                .setDomain(APP_HOST)
                .addPathHandler("/assets/", new WebViewAssetLoader.AssetsPathHandler(this))
                .build();

        if (BuildConfig.DEBUG) {
            WebView.setWebContentsDebuggingEnabled(true);
        }

        webView = new WebView(this);
        webView.setBackgroundColor(Color.parseColor("#0B1020"));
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

        webView.addJavascriptInterface(new OpenUNativeBridge(), "OpenUNative");

        webView.setWebViewClient(new WebViewClient() {
            @Nullable
            @Override
            public WebResourceResponse shouldInterceptRequest(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri != null && APP_HOST.equals(uri.getHost())) {
                    String path = uri.getPath();
                    if (path != null && path.startsWith("/assets/") && path.endsWith(".mp4")) {
                        WebResourceResponse ranged = serveRangeVideoAsset(path.substring("/assets/".length()), request.getRequestHeaders());
                        if (ranged != null) return ranged;
                    }
                    return assetLoader.shouldInterceptRequest(uri);
                }
                return super.shouldInterceptRequest(view, request);
            }

            @Override
            public boolean shouldOverrideUrlLoading(WebView view, WebResourceRequest request) {
                Uri uri = request.getUrl();
                if (uri == null) return false;
                String host = uri.getHost();
                if (APP_HOST.equals(host)) {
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
                Log.i("OpenU", "WebView onPageFinished: " + url);
                pushSafeInsetsToJs();
            }

            @Override
            public void onReceivedError(WebView view, WebResourceRequest request, WebResourceError error) {
                super.onReceivedError(view, request, error);
                if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.M && error != null && request != null) {
                    Log.e("OpenU", "WebView error (" + request.getUrl() + "): " + error.getDescription());
                }
            }
        });

        webView.setWebChromeClient(new WebChromeClient() {
            @Override
            public boolean onConsoleMessage(ConsoleMessage consoleMessage) {
                if (consoleMessage != null) {
                    Log.i("OpenU", "JS [" + consoleMessage.messageLevel() + "] " + consoleMessage.message()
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
                webView.evaluateJavascript(
                        "(window.OpenU && typeof window.OpenU.handleNativeBack === 'function') ? window.OpenU.handleNativeBack() : false",
                        value -> {
                            if ("true".equals(value)) {
                                return;
                            }
                            long now = System.currentTimeMillis();
                            if (now - lastBackPressMs < 2000L) {
                                finish();
                            } else {
                                lastBackPressMs = now;
                                Toast.makeText(MainActivity.this, "לחץ שוב ליציאה מ-OpenU Quest", Toast.LENGTH_SHORT).show();
                            }
                        }
                );
            }
        });

        webView.loadUrl(APP_START_URL);
    }

    private void pushSafeInsetsToJs() {
        if (webView == null) return;
        final String js = "if(window.__openuSetSafeInsets){window.__openuSetSafeInsets(" + lastTopInsetDp + "," + lastBottomInsetDp + ");}";
        webView.post(() -> webView.evaluateJavascript(js, null));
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

    /**
     * Serves uncompressed MP4 assets with full HTTP 206 Partial Content Range support
     * so HTML5 <video> seeking & scrubbing works smoothly offline in Android WebView.
     */
    @Nullable
    private WebResourceResponse serveRangeVideoAsset(String assetPath, @Nullable Map<String, String> headers) {
        try {
            AssetFileDescriptor afd = getAssets().openFd(assetPath);
            long totalLen = afd.getLength();
            long start = 0;
            long end = totalLen - 1;
            boolean isPartial = false;

            if (headers != null) {
                String rangeHeader = null;
                for (Map.Entry<String, String> e : headers.entrySet()) {
                    if ("range".equalsIgnoreCase(e.getKey())) {
                        rangeHeader = e.getValue();
                        break;
                    }
                }
                if (rangeHeader != null && rangeHeader.startsWith("bytes=")) {
                    String spec = rangeHeader.substring(6).trim();
                    int dash = spec.indexOf('-');
                    if (dash >= 0) {
                        String sPart = spec.substring(0, dash).trim();
                        String ePart = spec.substring(dash + 1).trim();
                        if (!sPart.isEmpty()) start = Long.parseLong(sPart);
                        if (!ePart.isEmpty()) end = Long.parseLong(ePart);
                        if (end >= totalLen) end = totalLen - 1;
                        if (start > end || start < 0) {
                            afd.close();
                            return null;
                        }
                        isPartial = true;
                    }
                }
            }

            long chunkLen = (end - start) + 1;
            FileInputStream fis = afd.createInputStream();
            if (start > 0) {
                long skipped = fis.skip(start);
                while (skipped < start) {
                    long more = fis.skip(start - skipped);
                    if (more <= 0) break;
                    skipped += more;
                }
            }

            InputStream bounded = new BoundedAssetInputStream(fis, afd, chunkLen);
            Map<String, String> respHeaders = new HashMap<>();
            respHeaders.put("Accept-Ranges", "bytes");
            respHeaders.put("Content-Length", String.valueOf(chunkLen));
            respHeaders.put("Cache-Control", "public, max-age=31536000");
            if (isPartial) {
                respHeaders.put("Content-Range", "bytes " + start + "-" + end + "/" + totalLen);
                return new WebResourceResponse("video/mp4", null, 206, "Partial Content", respHeaders, bounded);
            }
            return new WebResourceResponse("video/mp4", null, 200, "OK", respHeaders, bounded);
        } catch (Exception ignored) {
            return null;
        }
    }

    private static final class BoundedAssetInputStream extends InputStream {
        private final FileInputStream delegate;
        private final AssetFileDescriptor afd;
        private long remaining;

        BoundedAssetInputStream(FileInputStream delegate, AssetFileDescriptor afd, long length) {
            this.delegate = delegate;
            this.afd = afd;
            this.remaining = length;
        }

        @Override
        public int read() throws IOException {
            if (remaining <= 0) return -1;
            int b = delegate.read();
            if (b != -1) remaining--;
            return b;
        }

        @Override
        public int read(@NonNull byte[] b, int off, int len) throws IOException {
            if (remaining <= 0) return -1;
            int toRead = (int) Math.min(len, remaining);
            int n = delegate.read(b, off, toRead);
            if (n > 0) remaining -= n;
            return n;
        }

        @Override
        public void close() throws IOException {
            try {
                delegate.close();
            } finally {
                afd.close();
            }
        }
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
        public void shareText(String title, String text) {
            runOnUiThread(() -> {
                try {
                    Intent sendIntent = new Intent(Intent.ACTION_SEND);
                    sendIntent.setType("text/plain");
                    sendIntent.putExtra(Intent.EXTRA_SUBJECT, title != null ? title : "OpenU Quest 20594");
                    sendIntent.putExtra(Intent.EXTRA_TEXT, text != null ? text : "");
                    startActivity(Intent.createChooser(sendIntent, title != null ? title : "שיתוף מ-OpenU Quest"));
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
