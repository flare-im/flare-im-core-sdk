cmake_minimum_required(VERSION 3.22.1)

project(flare_core_android_sdk_jni LANGUAGES CXX)

set(FLARE_CLIENT_SDK_ROOT "${CMAKE_CURRENT_LIST_DIR}/../../../../..")
set(FLARE_CORE_FFI_HEADER_DIR "${FLARE_CLIENT_SDK_ROOT}/native/abi")
if(NOT DEFINED FLARE_CORE_FFI_ROOT)
    set(FLARE_CORE_FFI_ROOT "${FLARE_CLIENT_SDK_ROOT}/native/artifacts/android")
endif()
set(FLARE_CORE_FFI_DIR "${FLARE_CORE_FFI_ROOT}/${ANDROID_ABI}")
# The C ABI library the shim links: the Core one by default; a build that ships another library
# carrying the Core symbols (IM `flare_im_sdk_ffi`, a commercial build) passes its name.
if(NOT DEFINED FLARE_CORE_FFI_LIBRARY)
    set(FLARE_CORE_FFI_LIBRARY flare_im_core_sdk_ffi)
endif()

add_library(flare_im_core_android_sdk_jni SHARED flare_jni_bridge.cpp)

if(DEFINED FLARE_CONFIGURED_HANDLE_FACTORY)
    target_compile_definitions(flare_im_core_android_sdk_jni PRIVATE
        FLARE_CONFIGURED_HANDLE_FACTORY=${FLARE_CONFIGURED_HANDLE_FACTORY})
endif()

target_include_directories(
    flare_im_core_android_sdk_jni
    PRIVATE "${FLARE_CORE_FFI_HEADER_DIR}"
)

# Link against the prebuilt FFI .so via -L/-l (NOT an IMPORTED target with an absolute
# IMPORTED_LOCATION). The .so carries no DT_SONAME, so linking by absolute path bakes that
# host path into the JNI shim's DT_NEEDED -> on-device `dlopen failed: library
# "/Users/.../libflare_im_core_sdk_ffi.so" not found`. The -l<name> form instead records
# DT_NEEDED as the plain `lib${FLARE_CORE_FFI_LIBRARY}.so` basename, which the dynamic linker
# resolves from the app's native library directory when JniNativeBridge loads the shim.
target_link_directories(
    flare_im_core_android_sdk_jni
    PRIVATE "${FLARE_CORE_FFI_DIR}"
)

target_link_libraries(
    flare_im_core_android_sdk_jni
    PRIVATE
        ${FLARE_CORE_FFI_LIBRARY}
        log
)
