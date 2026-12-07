-keepattributes *Annotation*
-keepclassmembers class * {
    @android.webkit.JavascriptInterface <methods>;
}
-keep public class app.courseman.learn.MainActivity$CoursemanNativeBridge {
    public *;
}
-keep public class app.courseman.learn.MainActivity$OpenUNativeBridge {
    public *;
}
