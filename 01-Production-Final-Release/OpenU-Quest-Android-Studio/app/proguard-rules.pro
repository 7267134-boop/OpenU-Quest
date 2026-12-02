# Keep JavascriptInterface bridge methods exposed to WebView
-keepclassmembers class il.ac.openu.quest.MainActivity$OpenUNativeBridge {
    @android.webkit.JavascriptInterface <methods>;
}
