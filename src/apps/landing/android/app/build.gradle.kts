import java.util.Properties

plugins {
    id("com.android.application")
    // START: FlutterFire Configuration
    id("com.google.gms.google-services")
    // END: FlutterFire Configuration
    id("kotlin-android")
    // The Flutter Gradle Plugin must be applied after the Android and Kotlin Gradle plugins.
    id("dev.flutter.flutter-gradle-plugin")
}

val keystoreProperties = Properties()
val keystorePropertiesFile = rootProject.file("key.properties")
if (keystorePropertiesFile.exists()) {
    keystoreProperties.load(keystorePropertiesFile.inputStream())
}

fun readSigningValue(envName: String, propName: String): String? {
    val env = System.getenv(envName)
    if (!env.isNullOrBlank()) {
        return env
    }
    val prop = keystoreProperties.getProperty(propName)
    return if (prop.isNullOrBlank()) null else prop
}

val relKeyAlias = readSigningValue("ANDROID_KEY_ALIAS", "keyAlias")
val relKeyPass = readSigningValue("ANDROID_KEY_PASSWORD", "keyPassword")
val relStoreFile = readSigningValue("ANDROID_STORE_FILE", "storeFile")
val relStorePass = readSigningValue("ANDROID_STORE_PASSWORD", "storePassword")
val hasReleaseSigning = !relKeyAlias.isNullOrBlank() &&
        !relKeyPass.isNullOrBlank() &&
        !relStoreFile.isNullOrBlank() &&
        !relStorePass.isNullOrBlank()

android {
    namespace = "llc.lockard.landing"
    compileSdk = flutter.compileSdkVersion
    ndkVersion = flutter.ndkVersion

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    kotlinOptions {
        jvmTarget = JavaVersion.VERSION_17.toString()
    }

    signingConfigs {
        if (hasReleaseSigning) {
            create("release") {
                keyAlias = relKeyAlias
                keyPassword = relKeyPass
                storeFile = file(relStoreFile!!)
                storePassword = relStorePass
            }
        }
    }

    defaultConfig {
        applicationId = "llc.lockard.landing"
        minSdk = flutter.minSdkVersion
        targetSdk = flutter.targetSdkVersion
        versionCode = flutter.versionCode
        versionName = flutter.versionName
    }

    buildTypes {
        release {
            signingConfig = signingConfigs.findByName("release") ?: signingConfigs.getByName("debug")
        }
    }
}

flutter {
    source = "../.."
}
