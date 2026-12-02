# Search across platforms

Use `searchMessagesByQuery` for both account-wide and in-conversation search.
Set `conversationId` to restrict the query to one conversation. The shared
Rust dispatcher applies the supplied filters before sorting and limiting results.

See the authoritative [message-search contract](../../flare-im-core-engine/bindings/contract/message-search.md).
