package com.flare.im.model.entity

/** GENERATED. Do not edit by hand. */
/** The actions a message offers right now; all false for an unknown message. */
data class MessageActionAvailability(
    /** wire: `canReply`. Whether reply is offered. */
    val canReply: Boolean = false,
    /** wire: `canForward`. Whether forward is offered. */
    val canForward: Boolean = false,
    /** wire: `canCopy`. Whether copy is offered. */
    val canCopy: Boolean = false,
    /** wire: `canEdit`. Whether edit is offered. */
    val canEdit: Boolean = false,
    /** wire: `canDelete`. Whether delete is offered. */
    val canDelete: Boolean = false,
    /** wire: `canRecall`. Whether recall is offered. */
    val canRecall: Boolean = false,
    /** wire: `canPin`. Whether pin is offered. */
    val canPin: Boolean = false,
    /** wire: `canUnpin`. Whether unpin is offered. */
    val canUnpin: Boolean = false,
    /** wire: `canReact`. Whether react is offered. */
    val canReact: Boolean = false,
    /** wire: `canMultiSelect`. Whether multiSelect is offered. */
    val canMultiSelect: Boolean = false,
    /** wire: `canSave`. Whether save is offered. */
    val canSave: Boolean = false,
    /** wire: `canResend`. Whether resend is offered. */
    val canResend: Boolean = false,
)
