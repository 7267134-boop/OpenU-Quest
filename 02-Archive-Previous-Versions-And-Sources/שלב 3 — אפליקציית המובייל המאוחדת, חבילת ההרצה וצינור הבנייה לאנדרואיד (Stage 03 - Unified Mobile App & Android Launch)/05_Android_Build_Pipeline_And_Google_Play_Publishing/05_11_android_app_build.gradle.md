// \============================================================================  
// OpenU Quest — Optimized android/app/build.gradle & AndroidManifest.xml Reference  
// Application ID: il.ac.openu.yair.quest  
// \============================================================================

apply plugin: 'com.android.application'

android {  
    namespace "il.ac.openu.yair.quest"  
    compileSdk rootProject.ext.compileSdkVersion

    defaultConfig {  
        applicationId "il.ac.openu.yair.quest"  
        minSdkVersion 24          // תומך ב-99.2% ממכשירי האנדרואיד הפעילים (Android 7.0+)  
        targetSdkVersion 35       // תואם לדרישות Google Play Console לשנת 2026/2027 (Android 15\)  
        versionCode 1  
        versionName "1.0.0"  
        testInstrumentationRunner "androidx.test.runner.AndroidJUnitRunner"  
        aaptOptions {  
            // אל תדחס קובצי JSON ו-SVG של הקורסים כדי לאפשר קריאה ב-0ms מתוך ה-WebView  
            noCompress 'json', 'svg', 'woff2'  
            ignoreAssetsPattern '\!.svn:\!.git:\!.ds\_store:\!\*.scc:.\*:\!CVS:\!thumbs.db:\!picasa.ini:\!\*\~'  
        }  
    }

    signingConfigs {  
        release {  
            if (project.hasProperty('android.injected.signing.store.file')) {  
                storeFile file(project.property('android.injected.signing.store.file'))  
                storePassword project.property('android.injected.signing.store.password')  
                keyAlias project.property('android.injected.signing.key.alias')  
                keyPassword project.property('android.injected.signing.key.password')  
            } else if (file("../../openu-quest-release.keystore").exists()) {  
                storeFile file("../../openu-quest-release.keystore")  
                storePassword System.getenv("KEYSTORE\_PASSWORD") ?: "openu20594"  
                keyAlias System.getenv("KEY\_ALIAS") ?: "openu\_key"  
                keyPassword System.getenv("KEY\_PASSWORD") ?: "openu20594"  
            }  
        }  
    }

    buildTypes {  
        release {  
            signingConfig signingConfigs.release  
            minifyEnabled true  
            shrinkResources true  
            proguardFiles getDefaultProguardFile('proguard-android-optimize.txt'), 'proguard-rules.pro'  
        }  
        debug {  
            applicationIdSuffix ".debug"  
            versionNameSuffix "-debug"  
            debuggable true  
        }  
    }  
}

dependencies {  
    implementation fileTree(include: \['\*.jar'\], dir: 'libs')  
    implementation "androidx.appcompat:appcompat:\$androidxAppCompatVersion"  
    implementation "androidx.coordinatorlayout:coordinatorlayout:\$androidxCoordinatorLayoutVersion"  
    implementation "androidx.core:core-splashscreen:\$coreSplashScreenVersion"  
    implementation project(':capacitor-android')  
}

/\*  
\===============================================================================  
  android/app/src/main/AndroidManifest.xml (Reference Configuration)  
\===============================================================================  
\<?xml version="1.0" encoding="utf-8"?\>  
\<manifest xmlns:android="http\://schemas.android.com/apk/res/android"\>

    \<\!-- הרשאות רשת (לסנכרון מול Supabase כשיש חיבור), רטט והתראות מקומיות לשימור ה-Streak \--\>  
    \<uses-permission android:name="android.permission.INTERNET" /\>  
    \<uses-permission android:name="android.permission.ACCESS\_NETWORK\_STATE" /\>  
    \<uses-permission android:name="android.permission.VIBRATE" /\>  
    \<uses-permission android:name="android.permission.POST\_NOTIFICATIONS" /\>  
    \<uses-permission android:name="android.permission.RECEIVE\_BOOT\_COMPLETED" /\>

    \<application  
        android:allowBackup="true"  
        android:icon="@mipmap/ic\_launcher"  
        android:label="OpenU Quest"  
        android:roundIcon="@mipmap/ic\_launcher\_round"  
        android:supportsRtl="true"  
        android:hardwareAccelerated="true"  
        android:theme="@style/AppTheme"\>

        \<activity  
            android:configChanges="orientation\|keyboardHidden\|keyboard\|screenSize\|locale\|smallestScreenSize\|screenLayout\|uiMode"  
            android:name=".MainActivity"  
            android:label="OpenU Quest"  
            android:launchMode="singleTask"  
            android:screenOrientation="portrait"  
            android:exported="true"\>

            \<intent-filter\>  
                \<action android:name="android.intent.action.MAIN" /\>  
                \<category android:name="android.intent.category.LAUNCHER" /\>  
            \</intent-filter\>

            \<\!-- Deep Links & App Links לחיבור אוטומטי להזמנות דו-קרב 1v1 ול-Supabase OAuth \--\>  
            \<intent-filter android:autoVerify="true"\>  
                \<action android:name="android.intent.action.VIEW" /\>  
                \<category android:name="android.intent.category.DEFAULT" /\>  
                \<category android:name="android.intent.category.BROWSABLE" /\>  
                \<data android:scheme="https" android:host="openu-quest.pages.dev" /\>  
            \</intent-filter\>

            \<intent-filter\>  
                \<action android:name="android.intent.action.VIEW" /\>  
                \<category android:name="android.intent.category.DEFAULT" /\>  
                \<category android:name="android.intent.category.BROWSABLE" /\>  
                \<data android:scheme="openuquest" android:host="duel" /\>  
                \<data android:scheme="openuquest" android:host="auth-callback" /\>  
            \</intent-filter\>  
        \</activity\>  
    \</application\>  
\</manifest\>  
\*/  
