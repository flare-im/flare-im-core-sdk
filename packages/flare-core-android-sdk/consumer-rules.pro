# JNI_OnLoad resolves these upcalls by name and descriptor.
-keep class com.flare.im.bridge.JniNativeBridge {
    public static void completeResult(long, int, java.lang.String, java.lang.String, java.lang.String);
    public static void emitEvent(long, int, java.lang.String);
    public static void requestConnectToken(long, long);
}
