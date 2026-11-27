package com.flare.im.model.response

import com.flare.im.model.entity.MediaSavePlanItem

/** GENERATED. Do not edit by hand. */
/** media.save_plan answer. */
data class MediaSavePlanResponse(
    /** wire: `items`. In message order; empty when the message carries nothing to save. */
    val items: List<MediaSavePlanItem> = emptyList(),
)
