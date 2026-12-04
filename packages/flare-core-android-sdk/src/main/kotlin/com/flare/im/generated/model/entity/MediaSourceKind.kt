package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** How a media source names its file: an id already on the media service (uploaded, never uploaded again) or a local source that message.send uploads first (path, uri, blob). */
enum class MediaSourceKind { UPLOADED, PATH, URI, BLOB }
