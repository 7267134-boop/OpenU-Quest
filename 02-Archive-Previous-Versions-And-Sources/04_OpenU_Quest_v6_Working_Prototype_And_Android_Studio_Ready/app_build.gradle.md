plugins {  
    id 'com.android.application'  
}

android {  
    namespace 'il.ac.openu.quest'  
    compileSdk 34

    defaultConfig {  
        applicationId "il.ac.openu.quest"  
        minSdk 24  
        targetSdk 34  
        versionCode 60  
        versionName "6.0.0-Duolingo-OS"  
    }

    buildTypes {  
        release {  
            minifyEnabled false  
        }  
    }  
    compileOptions {  
        sourceCompatibility JavaVersion.VERSION\_17  
        targetCompatibility JavaVersion.VERSION\_17  
    }  
}

dependencies {  
    implementation 'androidx.appcompat:appcompat:1.6.1'  
    implementation 'androidx.webkit:webkit:1.10.0'  
}  
