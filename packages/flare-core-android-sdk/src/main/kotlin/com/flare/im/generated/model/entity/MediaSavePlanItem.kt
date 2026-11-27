package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** One file a save to device takes: native hosts get it saved by media.save_message_media, the browser downloads url (or the address fileId resolves to) itself. */
data class MediaSavePlanItem(
    /** wire: `fileId`. The stored file; when present the address is not used. */
    val fileId: String? = null,
    /** wire: `url`. A checked http(s) address, for media with no stored file. */
    val url: String? = null,
    /** wire: `fileName`. The name to save under: IMG_/VID_/AUD_ plus yyyyMMdd_HHmmss, or the sender's file name without folders. */
    val fileName: String = "",
    /** wire: `downloadKey`. The key the save is recorded under: fileId, else url. */
    val downloadKey: String = "",
    /** wire: `kind`. Picture, video, voice message or file. */
    val kind: MediaSaveKind,
)
