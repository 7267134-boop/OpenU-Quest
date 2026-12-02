\<\#  
.SYNOPSIS  
    OpenU Quest — One-Click Windows 11 Android Build & Packaging Script (05\_10\_build\_android\_all\_in\_one.ps1)  
.DESCRIPTION  
    סקריפט אוטומציה מלא למחשב ה-Lenovo (Windows 11, i7-13620H) של יאיר קורצמן.  
    מבצע ברצף אחד:  
    1\. בדיקת תלויות (Node.js, Python, Java keytool).  
    2\. הרצת סקריפט ההמרה מאתרי הסיכום (chapter\_1.html..chapter\_10.html) לקובצי JSON מודולריים.  
    3\. יצירת מפתח חתימה (openu-quest-release.keystore) אם טרם קיים וחילוץ טביעת אצבע SHA-256.  
    4\. עדכון אוטומטי של public/.well-known/assetlinks.json עם ה-SHA-256 שלך.  
    5\. בניית אפליקציית ה-Web עם Vite וסנכרון לתיקיית האנדרואיד באמצעות Capacitor.  
    6\. קימפול קובץ APK חתום (להפצה ישירה לחברים באו"פ) וקובץ AAB (להעלאה ל-Google Play).  
\#\>

param(  
    \[string\]\$KeystorePassword \= "openu20594",  
    \[string\]\$KeyAlias \= "openu\_key",  
    \[string\]\$CourseId \= "20594\_os",  
    \[switch\]\$SkipGradleBuild \= \$false  
)

\$ErrorActionPreference \= "Stop"  
Write-Host "======================================================================" \-ForegroundColor Cyan  
Write-Host "  OpenU Quest — Android APK/AAB & PWA Automated Build Pipeline (v1.0) " \-ForegroundColor Cyan  
Write-Host "======================================================================" \-ForegroundColor Cyan

\# 1\. בדיקת כלים מותקנים  
foreach (\$cmd in @("node", "npm", "python", "keytool")) {  
    if (-not (Get-Command \$cmd \-ErrorAction SilentlyContinue)) {  
        Write-Warning "הכלי '\$cmd' לא נמצא ב-PATH. ודא ש-Node.js, Python ו-JDK מותקנים."  
    } else {  
        Write-Host "\[OK\] נמצא כלי: \$cmd" \-ForegroundColor Green  
    }  
}

\# 2\. יצירת Keystore אם אינו קיים  
\$keystoreFile \= Join-Path \$PSScriptRoot "openu-quest-release.keystore"  
if (-not (Test-Path \$keystoreFile)) {  
    Write-Host "\`n\[Step 1/5\] מייצר מפתח חתימה דיגיטלי (openu-quest-release.keystore)..." \-ForegroundColor Yellow  
    keytool \-genkeypair \-v \`  
        \-keystore \$keystoreFile \`  
        \-alias \$KeyAlias \`  
        \-keyalg RSA \`  
        \-keysize 2048 \`  
        \-validity 10000 \`  
        \-storepass \$KeystorePassword \`  
        \-keypass \$KeystorePassword \`  
        \-dname "CN=Yair Kurtzman, OU=Computer Science, O=OpenU Quest, L=Lod, S=Center, C=IL"  
} else {  
    Write-Host "\`n\[Step 1/5\] מפתח חתימה קיים נמצא: \$keystoreFile" \-ForegroundColor Green  
}

\# 3\. חילוץ SHA-256 ועדכון assetlinks.json  
Write-Host "\`n\[Step 2/5\] מחלץ טביעת אצבע SHA-256 ומעדכן את .well-known/assetlinks.json..." \-ForegroundColor Yellow  
\$certOutput \= keytool \-list \-v \-keystore \$keystoreFile \-alias \$KeyAlias \-storepass \$KeystorePassword  
\$sha256Line \= (\$certOutput \| Select-String "SHA256:").Line  
if (\$sha256Line \-match "SHA256:\\s\*(\[0-9A-F:\]+)") {  
    \$sha256Fingerprint \= \$Matches\[1\]  
    Write-Host "   \-\> SHA-256 Fingerprint: \$sha256Fingerprint" \-ForegroundColor Cyan

    \$wellKnownDir \= Join-Path \$PSScriptRoot "public\\.well-known"  
    if (-not (Test-Path \$wellKnownDir)) { New-Item \-ItemType Directory \-Path \$wellKnownDir \-Force \| Out-Null }  
    \$assetLinksObj \= @(  
        @{  
            relation \= @(  
                "delegate\_permission/common.handle\_all\_urls",  
                "delegate\_permission/common.get\_login\_creds"  
            )  
            target \= @{  
                namespace \= "android\_app"  
                package\_name \= "il.ac.openu.yair.quest"  
                sha256\_cert\_fingerprints \= @(\$sha256Fingerprint)  
            }  
        }  
    )  
    \$assetLinksObj \| ConvertTo-Json \-Depth 5 \| Set-Content \-Path (Join-Path \$wellKnownDir "assetlinks.json") \-Encoding UTF8  
    Write-Host "   \-\> הקובץ public/.well-known/assetlinks.json עודכן בהצלחה\!" \-ForegroundColor Green  
}

\# 4\. הרצת סקריפט המרת הקורס (אם קיים)  
if (Test-Path (Join-Path \$PSScriptRoot "tools\\html\_to\_quest\_packager.py")) {  
    Write-Host "\`n\[Step 3/5\] מריץ את html\_to\_quest\_packager.py לעדכון קובצי ה-JSON של הקורס..." \-ForegroundColor Yellow  
    python tools\\html\_to\_quest\_packager.py  
}

\# 5\. בניית Web וסנכרון ל-Capacitor  
Write-Host "\`n\[Step 4/5\] בונה את חבילת ה-Web ומסנכרן לתיקיית Android..." \-ForegroundColor Yellow  
if (-not (Test-Path (Join-Path \$PSScriptRoot "node\_modules"))) {  
    npm install  
}  
npm run build  
if (-not (Test-Path (Join-Path \$PSScriptRoot "android"))) {  
    npx cap add android  
} else {  
    npx cap sync android  
}

\# 6\. קימפול APK ו-AAB עם Gradle  
if (-not \$SkipGradleBuild \-and (Test-Path (Join-Path \$PSScriptRoot "android\\gradlew.bat"))) {  
    Write-Host "\`n\[Step 5/5\] מקמפל וחותם על קובצי ה-APK וה-AAB..." \-ForegroundColor Yellow  
    Push-Location (Join-Path \$PSScriptRoot "android")  
    .\\gradlew.bat assembleRelease bundleRelease \`  
        "-Pandroid.injected.signing.store.file=\$keystoreFile" \`  
        "-Pandroid.injected.signing.store.password=\$KeystorePassword" \`  
        "-Pandroid.injected.signing.key.alias=\$KeyAlias" \`  
        "-Pandroid.injected.signing.key.password=\$KeystorePassword"  
    Pop-Location

    Write-Host "\`n======================================================================" \-ForegroundColor Green  
    Write-Host "  הבנייה הושלמה בהצלחה\!" \-ForegroundColor Green  
    Write-Host "  APK להתקנה ישירה: android\\app\\build\\outputs\\apk\\release\\app-release.apk" \-ForegroundColor Green  
    Write-Host "  AAB ל-Google Play: android\\app\\build\\outputs\\bundle\\release\\app-release.aab" \-ForegroundColor Green  
    Write-Host "======================================================================" \-ForegroundColor Green  
}  
