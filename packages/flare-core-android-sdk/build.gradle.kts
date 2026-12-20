plugins {
    id("com.android.library")
    id("org.jetbrains.kotlin.android")
}

val productFfiDir = providers.environmentVariable("FLARE_SDK_PRODUCT_DIST")
    .map { file(it).resolve("android") }
// A source host can package its own product library and point the JNI linker to that same copy.
val hostFfiDir = providers.gradleProperty("flare.coreFfiRoot")
    .map { rootProject.file(it) }
val linkedFfiDir = productFfiDir.orElse(hostFfiDir)
// The C ABI library the JNI shim links (CMake FLARE_CORE_FFI_LIBRARY); unset keeps the Core one.
val coreFfiLibrary = providers.gradleProperty("flare.coreFfiLibrary")
    .orElse(providers.environmentVariable("FLARE_CORE_FFI_LIBRARY"))
val configuredHandleFactory = providers.gradleProperty("flare.configuredHandleFactory")

android {
    namespace = "com.flare.im"
    compileSdk = 35
    ndkVersion = "28.2.13676358"

    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }

    defaultConfig {
        minSdk = 23
        consumerProguardFiles("consumer-rules.pro")

        ndk {
            val supported = listOf("armeabi-v7a", "arm64-v8a", "x86_64")
            val library = coreFfiLibrary.getOrElse("flare_im_core_sdk_ffi")
            abiFilters += linkedFfiDir.orNull?.let { dir ->
                supported.filter { abi -> dir.resolve("$abi/lib$library.so").isFile }.also {
                    require(it.isNotEmpty()) { "No Android $library libraries under ${dir.absolutePath}" }
                }
            } ?: supported
        }

        externalNativeBuild {
            cmake {
                cppFlags += listOf("-std=c++17", "-fexceptions", "-frtti")
                linkedFfiDir.orNull?.let { arguments += "-DFLARE_CORE_FFI_ROOT=${it.absolutePath}" }
                coreFfiLibrary.orNull?.let { arguments += "-DFLARE_CORE_FFI_LIBRARY=$it" }
                configuredHandleFactory.orNull?.let { arguments += "-DFLARE_CONFIGURED_HANDLE_FACTORY=$it" }
            }
        }
    }

    externalNativeBuild {
        cmake {
            path = file("src/main/cpp/CMakeLists.txt")
        }
    }

    val nativeLibraries = sourceSets.getByName("main").jniLibs
    if (hostFfiDir.isPresent) {
        nativeLibraries.setSrcDirs(emptyList<File>())
    } else {
        productFfiDir.orNull?.let { nativeLibraries.setSrcDirs(listOf(it)) }
    }
}

kotlin {
    jvmToolchain(17)
}

dependencies {
    // PlatformLifecycle lives in its own module (no native library) so hosts with their own engine reuse it;
    // a build that includes this package includes `:flare-core-android-lifecycle` next to it.
    api(project(":flare-core-android-lifecycle"))
    implementation("org.jetbrains.kotlinx:kotlinx-coroutines-core:1.9.0")

    testImplementation("junit:junit:4.13.2")
    testImplementation(kotlin("test"))
    // The Android stub jar has no working org.json; local unit tests use the real one.
    testImplementation("org.json:json:20240303")
}

// LinkStatusVectorTest reads the engine's shared link status vectors. Declared as a test input so a changed
// vector file reruns the tests instead of Gradle calling them up to date.
val linkStatusVectors = layout.projectDirectory.file("../../../flare-im-core-engine/tests/vectors/link_status.json")
tasks.withType<Test>().configureEach {
    if (linkStatusVectors.asFile.isFile) {
        inputs.file(linkStatusVectors)
            .withPathSensitivity(PathSensitivity.RELATIVE)
            .withPropertyName("linkStatusVectors")
    }
}
