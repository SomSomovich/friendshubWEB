/* tslint:disable */
/* eslint-disable */

export class BrowserApi {
    free(): void;
    [Symbol.dispose](): void;
    addChannelBot(input: any): Promise<any>;
    addContact(input: any): Promise<any>;
    addConversationToFolder(input: any): Promise<any>;
    addGroupAddException(input: any): Promise<any>;
    addGroupMember(input: any): Promise<any>;
    addPollOption(input: any): Promise<any>;
    addPostReaction(input: any): Promise<any>;
    addPresenceException(input: any): Promise<any>;
    addProfileException(input: any): Promise<any>;
    /**
     * Calls the JSON-only Bot API callback-answer endpoint using its bot token.
     */
    answerBotCallbackQuery(token: string, input: any): Promise<any>;
    archiveConversation(input: any): Promise<any>;
    banGroupMember(input: any): Promise<any>;
    /**
     * Fetches and decrypts one conversation HTTP-history page in an isolated
     * Signal store. `known_envelope_ids` must come from the host database. The
     * returned replay token is not committed until
     * `commitHistoryReplayWorkflow` confirms one durable host transaction.
     */
    beginConversationHistoryPageWorkflow(account_id: string, conversation_id: string, query: any, known_envelope_ids: any): Promise<any>;
    /**
     * Fetches and decrypts the current device's Saved Messages HTTP-history
     * page. Rust resolves `/saved` and `/saved/messages`; the caller supplies
     * the same IndexedDB known-ID snapshot used for conversation history.
     */
    beginSavedHistoryPageWorkflow(account_id: string, query: any, known_envelope_ids: any): Promise<any>;
    blockAccount(input: any): Promise<any>;
    /**
     * Builds WEB's encrypted message payload with the stable message id and
     * Unix-seconds timestamp supplied by the caller. Returns UTF-8 JSON hex,
     * ready for the Signal encrypt operation.
     */
    buildMessagePayload(message_id: string, draft: any, created_at: number): string;
    /**
     * Returns only the channel publication permission boolean.
     */
    canPublish(channel_id: string): Promise<any>;
    cancelAccountDeletion(): Promise<any>;
    cancelScheduled(input: any): Promise<any>;
    checkHandleAvailability(input: any): Promise<any>;
    claimAttachment(input: any): Promise<any>;
    clearCallHistory(): Promise<any>;
    /**
     * Clears the account session and device routing number.
     */
    clearSession(): void;
    clearStatus(): Promise<any>;
    /**
     * Atomically commits one previously staged HTTP-history page through the
     * host. The callback must compare `baseSignalSnapshot` with its persisted
     * crypto snapshot and, in the same IndexedDB transaction, write messages,
     * attachment keys, progress IDs, and `signalSnapshot`. On a CAS conflict
     * it returns `{ committed: false, conflict: true }` without partial writes.
     * It must deduplicate messages by `(accountId, conversationId, messageId)`;
     * if an envelope decodes to an already stored logical message, record that
     * envelope ID in `history_progress` so its ratchet is not consumed again.
     * The callback also receives `rollbackEnvelopeIds` so a prior separately
     * persisted copy of this page can be removed in the same transaction.
     * If a caller had separately written this page, or active WASM state
     * changes while the callback awaits, Rust asks the host to atomically roll
     * back the token's records, attachment keys, progress, and snapshot.
     * Rollback requests are idempotent; the host must return `rolledBack`.
     */
    commitHistoryReplayWorkflow(account_id: string, replay_token: string, persist_history_transaction: Function): Promise<any>;
    confirmAccountDeletion(input: any): Promise<any>;
    createBot(): Promise<any>;
    /**
     * Creates a channel post with WEB's required `Idempotency-Key` header.
     */
    createChannelPost(channel_id: string, input: any, idempotency_key: string): Promise<any>;
    createChannel(input: any): Promise<any>;
    createDirectConversation(input: any): Promise<any>;
    createFolder(input: any): Promise<any>;
    createGroup(input: any): Promise<any>;
    createInvite(input: any): Promise<any>;
    /**
     * Creates a poll in a conversation using WEB's request shape.
     */
    createPoll(conversation_id: string, input: any): Promise<any>;
    deleteAvatar(): Promise<any>;
    deleteBot(input: any): Promise<any>;
    deleteCall(input: any): Promise<any>;
    deleteChannelAvatar(channel_id: string): Promise<any>;
    deleteChannelPost(input: any): Promise<any>;
    deleteChannel(input: any): Promise<any>;
    deleteFolder(input: any): Promise<any>;
    deleteGroupAvatar(group_id: string): Promise<any>;
    deleteGroup(input: any): Promise<any>;
    deletePollOption(input: any): Promise<any>;
    deletePoll(input: any): Promise<any>;
    disableTotp(input: any): Promise<any>;
    /**
     * Discards a staged HTTP-history page that the host did not persist.
     */
    discardHistoryReplayWorkflow(replay_token: string): any;
    /**
     * Distributes a sender-key message to every current non-self member
     * device. Calling this directly is useful when a group is created before
     * its first message; group-message workflow also performs this step.
     */
    distributeGroupSenderKeyWorkflow(push: BrowserPushClient, account_id: string, conversation_id: string, persist_signal_snapshot: Function): Promise<any>;
    editChannelPost(input: any): Promise<any>;
    /**
     * Encrypts one payload for a peer device. A fresh one-time prekey bundle
     * is fetched and consumed only when no Signal session exists locally.
     * The result uses WEB's `{ ciphertextHex, isPrekeyMessage }` contract.
     */
    encryptForDevice(account_id: string, peer_account_id: string, peer_device_number: number, local_device_number: number, plaintext_hex: string): Promise<any>;
    enrollTotp(): Promise<any>;
    fetchAttachmentChunk(download_url: string): Promise<any>;
    finalizeAttachment(input: any): Promise<any>;
    getAccountDeletionStatus(): Promise<any>;
    getAccountPresence(input: any): Promise<any>;
    getAccountProfile(input: any): Promise<any>;
    /**
     * Loads all account summaries in WEB's 200-ID batches.
     */
    getAccountsBatch(account_ids: any): Promise<any>;
    getAllowNudges(): Promise<any>;
    getAttachmentChunks(input: any): Promise<any>;
    /**
     * Returns a browser-renderable avatar source while keeping URL policy and
     * object-URL memory ownership inside friendshub-core.
     *
     * Public account avatars use the API URL directly because the API redirects
     * them to object storage, whose response may not allow CORS reads. Other
     * avatar routes are fetched by core and returned as a library-owned Blob URL.
     */
    getAvatarImageSource(input: any): Promise<any>;
    /**
     * Fetches an account or conversation image as bytes without browser caching.
     * The BrowserRestClient only attaches session headers to a relative path
     * or a same-origin URL normalized to one; cross-origin signed URLs remain
     * credential-free.
     */
    getAvatarImage(input: any): Promise<any>;
    getBotInfo(input: any): Promise<any>;
    /**
     * Calls the JSON-only Bot API endpoint using its bot token.
     */
    getBotUpdates(token: string, input: any): Promise<any>;
    getChannelAnalytics(input: any): Promise<any>;
    getChannelByHandle(input: any): Promise<any>;
    getChannelPost(input: any): Promise<any>;
    getChannel(input: any): Promise<any>;
    getConversationEnvelopes(input: any): Promise<any>;
    getConversationReads(input: any): Promise<any>;
    getConversation(input: any): Promise<any>;
    getDiscoverProfileDetails(input: any): Promise<any>;
    getDiscoverProfile(): Promise<any>;
    getDmPolicy(): Promise<any>;
    getGroupAddPolicy(): Promise<any>;
    getGroupByHandle(input: any): Promise<any>;
    getGroup(input: any): Promise<any>;
    getHealth(): Promise<any>;
    getIceServers(): Promise<any>;
    getInvisible(): Promise<any>;
    getMe(): Promise<any>;
    getMetrics(): Promise<any>;
    /**
     * Returns the peer prekey bundle with its wire keys intact, as WEB expects.
     */
    getPeerBundle(peer_account_id: string, device_number: number): Promise<any>;
    getPoll(input: any): Promise<any>;
    getPostDiscussion(input: any): Promise<any>;
    getPrekeyStatus(): Promise<any>;
    getProfileFields(): Promise<any>;
    getProfilePrivacy(): Promise<any>;
    /**
     * Returns the public VAPID key. A missing endpoint or an empty server key
     * means Web Push is disabled for this deployment and returns `null`.
     */
    getPushVapidKey(): Promise<any>;
    getSavedConversation(): Promise<any>;
    /**
     * Returns full encrypted-message history for the current device.
     */
    getSavedMessages(input: any): Promise<any>;
    hideDiscoverProfile(): Promise<any>;
    initAttachment(input: any): Promise<any>;
    initiateAccountDeletion(): Promise<any>;
    /**
     * Resolves an invite and returns its conversation ID, matching WEB.
     */
    joinByInvite(token: string): Promise<any>;
    joinGroup(input: any): Promise<any>;
    leaveConversation(input: any): Promise<any>;
    /**
     * Fetches all post reactions in pages of 200, matching WEB's helper.
     */
    listAllPostReactions(post_id: string): Promise<any>;
    listBlocks(): Promise<any>;
    listBotMessages(input: any): Promise<any>;
    listBots(): Promise<any>;
    listCalls(input: any): Promise<any>;
    listChannelMembers(input: any): Promise<any>;
    listChannelPosts(input: any): Promise<any>;
    listContacts(): Promise<any>;
    listConversations(): Promise<any>;
    listDiscoverProfiles(input: any): Promise<any>;
    listFolders(): Promise<any>;
    listGroupAddExceptions(): Promise<any>;
    listGroupBans(input: any): Promise<any>;
    listGroupMembers(input: any): Promise<any>;
    listInvites(input: any): Promise<any>;
    listOwnDevices(): Promise<any>;
    listOwnedBots(): Promise<any>;
    listPeerDevices(input: any): Promise<any>;
    listPinnedMessages(input: any): Promise<any>;
    listPinnedPosts(input: any): Promise<any>;
    listPolls(input: any): Promise<any>;
    listPostReactions(input: any): Promise<any>;
    listPresenceExceptions(): Promise<any>;
    listProfileExceptions(): Promise<any>;
    listPublicChannels(input: any): Promise<any>;
    listPublicGroups(input: any): Promise<any>;
    listScheduled(): Promise<any>;
    listSecurityEvents(input: any): Promise<any>;
    listSessions(): Promise<any>;
    loginWithTotp(input: any): Promise<any>;
    login(input: any): Promise<any>;
    logout(): Promise<any>;
    markConversationRead(input: any): Promise<any>;
    muteConversation(input: any): Promise<any>;
    muteMember(input: any): Promise<any>;
    /**
     * Creates the operation-oriented API using the same `/api/v1` base URL as
     * [`BrowserRestClient`]. Authentication is set later with `setSession`.
     */
    constructor(api_base: string);
    pinChannelPost(input: any): Promise<any>;
    pinMessage(input: any): Promise<any>;
    /**
     * Repeatedly long-polls JSON bot updates. Each update is acknowledged by
     * advancing `offset` only after the awaited callback succeeds. Aborting
     * the supplied signal resolves with the last fully handled update ID.
     */
    pollBotUpdates(token: string, input: any, on_update: Function, on_offset?: Function | null): Promise<any>;
    putAttachmentChunk(upload_url: string, sealed: Uint8Array): Promise<any>;
    /**
     * Decrypts one delivered WEB envelope, asks the host to commit the typed
     * event and post-decrypt Signal snapshot atomically, then acknowledges the
     * original durable envelope ID. `receive_transaction` first receives a
     * `phase: "lookup"` request; it must return `{ committed: true }` for an
     * already committed event (allowing ACK-only retry) or
     * `{ committed: false }` when no committed event exists. After decryption
     * it receives `phase: "commit"` and must resolve to `{ committed: true }`
     * only after the IndexedDB transaction has durably written the semantic
     * event, Signal snapshot, and (for history) the raw fragment keyed by the
     * supplied storage key. For history, the host must persist raw chunks by
     * that key, assemble from persisted fragments, and keep fragments until
     * the assembled message/attachment writes are durable; the in-memory
     * assembler alone is not sufficient to confirm this commit. A rejected
     * or unconfirmed commit restores the pre-decrypt Signal snapshot and never
     * ACKs. ACK failure leaves the committed state intact; the next delivery
     * is recognized by `lookup`.
     */
    receiveEnvelopeWorkflow(push: BrowserPushClient, account_id: string, local_device_number: number, delivered_envelope: any, receive_transaction: Function): Promise<any>;
    recommendChunkSize(input: any): Promise<any>;
    recordCall(input: any): Promise<any>;
    /**
     * Registers the current device using the session token without sending a
     * device-routing header, matching WEB's `registerDevice` request.
     */
    registerDevice(input: any): Promise<any>;
    register(input: any): Promise<any>;
    releaseAttachment(input: any): Promise<any>;
    /**
     * Releases an image source created by `getAvatarImageSource`.
     */
    releaseAvatarImageSource(source: string): void;
    removeChannelMember(input: any): Promise<any>;
    removeContact(input: any): Promise<any>;
    removeConversationFromFolder(input: any): Promise<any>;
    removeGroupAddException(input: any): Promise<any>;
    removeGroupMemberTag(input: any): Promise<any>;
    removeGroupMember(input: any): Promise<any>;
    removePostReaction(input: any): Promise<any>;
    removePresenceException(input: any): Promise<any>;
    removeProfileException(input: any): Promise<any>;
    resolveHandle(input: any): Promise<any>;
    /**
     * Resolves up to 200 handles and returns the WEB-compatible items array.
     */
    resolveHandles(handles: any): Promise<any>;
    /**
     * Revokes all account sessions and returns the WEB-compatible count.
     */
    revokeAllSessions(): Promise<any>;
    revokeDevice(input: any): Promise<any>;
    revokeInvite(input: any): Promise<any>;
    revokeSession(input: any): Promise<any>;
    rotateBotToken(input: any): Promise<any>;
    saveDiscoverProfile(input: any): Promise<any>;
    searchContacts(input: any): Promise<any>;
    /**
     * Fetches global search and returns the WEB-compatible result array.
     */
    searchGlobal(input: any): Promise<any>;
    /**
     * Pairwise-sends an attachment key to all devices of one recipient.
     * Attachment bytes remain in the browser; only the already-created key
     * and nonce metadata enter this encrypted envelope.
     */
    sendAttachmentKeyWorkflow(push: BrowserPushClient, account_id: string, recipient_account_id: string, attachment_id: string, key_hex: string, base_nonce_hex: string, conversation_id: string | null | undefined, persist_signal_snapshot: Function): Promise<any>;
    sendBotMessage(input: any): Promise<any>;
    /**
     * Sends one group message. Sender-key distributions are pairwise encrypted
     * and precede the sender-key-encrypted group message in the upload batch;
     * this also makes repeated calls safe when the caller's membership list
     * changes between sends.
     */
    sendGroupMessageWorkflow(push: BrowserPushClient, account_id: string, conversation_id: string, draft: any, message_id: string, created_at: number, send_at: number | null | undefined, persist_signal_snapshot: Function): Promise<any>;
    /**
     * Answers an own-device history request using the WEB history wire format.
     * The host supplies item records read from its IndexedDB; Rust validates
     * them, creates one stable transfer UUID and completion marker per
     * requested conversation, fragments/encrypts every item, persists the
     * Signal snapshot, then queues the envelopes. `queued` is not a receipt.
     */
    sendHistoryWorkflow(push: BrowserPushClient, account_id: string, target_device_number: number, conversation_ids: any, item_records: any, persist_signal_snapshot: Function): Promise<any>;
    /**
     * Sends an edit, delete, or reaction to all other conversation members and
     * best-effort syncs this account's other devices. `action` is one of
     * `{kind:'edit',newText}`, `{kind:'delete'}`, or
     * `{kind:'reaction',emoji:string|null}`.
     */
    sendMessageActionWorkflow(push: BrowserPushClient, account_id: string, conversation_id: string, target_message_id: string, action: any, timestamp: number, persist_signal_snapshot: Function): Promise<any>;
    /**
     * Builds, encrypts, fans out, snapshots, and uploads one direct message.
     * `message_id` and `created_at` are supplied by the caller exactly once so
     * an offline retry can retain WEB's logical message identity and time.
     * The result contains `localMessage` for the host's IndexedDB write and
     * `signalSnapshot` for recovery. `queued` means the WebSocket accepted the
     * upload into its send queue; it is not a server receipt.
     */
    sendMessageWorkflow(push: BrowserPushClient, account_id: string, conversation_id: string, draft: any, message_id: string, created_at: number, send_at: number | null | undefined, persist_signal_snapshot: Function): Promise<any>;
    /**
     * Sends a Saved Messages copy to this account's other devices. The caller
     * may pass the saved conversation id already in its model; when omitted,
     * Rust resolves `/saved`. A single-device account succeeds with no upload.
     */
    sendSavedMessageWorkflow(push: BrowserPushClient, account_id: string, conversation_id: string | null | undefined, draft: any, message_id: string, created_at: number, persist_signal_snapshot: Function): Promise<any>;
    setAllowNudges(input: any): Promise<any>;
    setBotHandle(input: any): Promise<any>;
    setChannelHandle(input: any): Promise<any>;
    setChannelMemberRole(input: any): Promise<any>;
    setChannelPublic(input: any): Promise<any>;
    setConversationNotificationLevel(input: any): Promise<any>;
    setDmPolicy(input: any): Promise<any>;
    setGroupAddPolicy(input: any): Promise<any>;
    setGroupHandle(input: any): Promise<any>;
    setGroupMemberTag(input: any): Promise<any>;
    setInvisible(input: any): Promise<any>;
    setLinkedGroup(input: any): Promise<any>;
    setMemberRole(input: any): Promise<any>;
    /**
     * Registers an optional zero-argument notification called after each
     * successful authenticated mutation. Callback failures do not turn an
     * already successful server mutation into an API failure.
     */
    setMutationCallback(callback?: Function | null): void;
    setProfileFields(input: any): Promise<any>;
    setProfileHiddenFromSearch(input: any): Promise<any>;
    setProfileHidden(input: any): Promise<any>;
    /**
     * Retries one 429 response when the server provides a valid
     * `Retry-After` value. Enabled by default.
     */
    setRetryOnRateLimit(enabled: boolean): void;
    /**
     * Stores the current account session and device routing number.
     * Pass null/undefined for `deviceNumber` to omit `X-Device-Number`.
     */
    setSession(session_token: string, device_number?: number | null): void;
    setStatus(input: any): Promise<any>;
    /**
     * Changes the Fetch timeout used by all subsequent operations.
     */
    setTimeoutMs(timeout_ms: number): void;
    setUsername(input: any): Promise<any>;
    stopPoll(input: any): Promise<any>;
    subscribeChannel(input: any): Promise<any>;
    /**
     * Registers the current browser subscription. The backend wire shape and
     * its 512-character user-agent bound are owned by the library.
     */
    subscribePush(input: any): Promise<any>;
    transferChannelOwnership(input: any): Promise<any>;
    transferGroupOwnership(input: any): Promise<any>;
    unarchiveConversation(input: any): Promise<any>;
    unbanGroupMember(input: any): Promise<any>;
    unblockAccount(input: any): Promise<any>;
    unmuteConversation(input: any): Promise<any>;
    unpinChannelPost(input: any): Promise<any>;
    unpinMessage(input: any): Promise<any>;
    unsubscribeChannel(input: any): Promise<any>;
    /**
     * Removes the current device's server-side push association.
     */
    unsubscribePush(endpoint: string): Promise<any>;
    updateFolder(input: any): Promise<any>;
    updateGroup(input: any): Promise<any>;
    /**
     * Uploads an account WebP using the WEB upload-session and presigned PUT flow.
     */
    uploadAvatar(webp_bytes: Uint8Array): Promise<any>;
    uploadChannelAvatar(channel_id: string, webp_bytes: Uint8Array): Promise<any>;
    uploadGroupAvatar(group_id: string, webp_bytes: Uint8Array): Promise<any>;
    uploadPrekeys(input: any): Promise<any>;
    verifyTotpEnrollment(input: any): Promise<any>;
    votePoll(input: any): Promise<any>;
}

/**
 * Coordinates the caller/callee state machine around [`crate::BrowserRtcManager`].
 *
 * `get_ice_servers` must return a Promise for the actual `GET /webrtc/ice-servers`
 * response (`{ iceServers, ttlSeconds }`). `send_signal` must return a Promise
 * that resolves when one frame has been encrypted/fanned out and handed to the
 * WebSocket sender. It receives one object per signal:
 * `{ peer_account_id, conversation_id, envelope_type, payload }`. `payload` is
 * the WEB-compatible JSON object `{ call_id, kind, sdp, candidate, reason }`.
 * A candidate is never batched with another signal.
 */
export class BrowserCallManager {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Accepts the active incoming offer, creates a local answer, and sends it.
     * ICE gathered before the answer is sent remains held and is released in order.
     */
    accept_call(): Promise<void>;
    /**
     * Returns the active call descriptor, or `null` when idle.
     */
    active_call(): any;
    /**
     * Clears the call state and closes any owned peer connection.
     */
    close(): void;
    /**
     * Declines the active incoming call and sends `reject` with reason `declined`.
     */
    decline_call(): boolean;
    /**
     * Applies a decrypted call payload received from an envelope delivery.
     *
     * The push/Signal layer should call this only for envelope types 10–14,
     * after pairwise decryption and JSON parsing. Returns `true` when the
     * payload was valid and handled or intentionally ignored as stale/duplicate.
     */
    handle_signal(sender_account_id: string, conversation_id: string | null | undefined, payload: any): Promise<boolean>;
    /**
     * Ends either half of the active call. An unanswered incoming call is rejected.
     */
    hang_up(): boolean;
    /**
     * Takes the browser RTC manager plus the REST and encrypted-signal adapters.
     *
     * `get_ice_servers()` returns the web API's `{ iceServers, ttlSeconds }`.
     * `send_signal(request)` encrypts the exact payload and uploads its single
     * envelope batch via the active push connection. Both callbacks must return
     * Promises. The send callback must map envelope types 10 through 14 to the
     * generated FriendsHub protobuf enum values.
     */
    constructor(rtc_manager: any, get_ice_servers: Function, send_signal: Function);
    /**
     * Installs the WEB-owned persistence check for calls already finished in
     * IndexedDB. Receives `call_id` and may return either a boolean or a
     * Promise<boolean>. A failed check is treated as a cache miss, matching
     * WEB's behavior when local settings cannot be read.
     */
    set_finished_incoming_check(callback?: Function | null): void;
    /**
     * Receives the call descriptor after the browser RTC connection succeeds.
     */
    set_on_call_connected(callback?: Function | null): void;
    /**
     * Receives `(call_descriptor, status)` exactly once when the call finishes.
     * The status is one of `completed`, `missed`, `rejected`, `cancelled`, `failed`.
     */
    set_on_call_ended(callback?: Function | null): void;
    /**
     * Receives `(call_descriptor, error)` for a recoverable setup/send failure.
     */
    set_on_call_failed(callback?: Function | null): void;
    /**
     * Receives the call descriptor and peer's optional reject reason.
     */
    set_on_call_rejected(callback?: Function | null): void;
    /**
     * Registers a separate callback for a newly received offer.
     * Receives the call descriptor, including `pending_offer_sdp`.
     */
    set_on_incoming_call(callback?: Function | null): void;
    /**
     * Receives `(call_id, MediaStream)` after local capture or camera switching.
     */
    set_on_local_stream(callback?: Function | null): void;
    /**
     * Registers a separate callback for a call started by this device.
     * Receives the call descriptor.
     */
    set_on_outgoing_call(callback?: Function | null): void;
    /**
     * Receives `(call_descriptor, previous_phase)` on each phase transition.
     */
    set_on_phase_changed(callback?: Function | null): void;
    /**
     * Receives `(call_id, MediaStream)` as remote tracks arrive.
     */
    set_on_remote_stream(callback?: Function | null): void;
    /**
     * Receives `call_id` when a remote video track arrives.
     */
    set_on_remote_video(callback?: Function | null): void;
    /**
     * Receives `(call_id, kind, error)` when a queued signal cannot be sent.
     */
    set_on_signal_failed(callback?: Function | null): void;
    /**
     * Toggles local camera tracks for an active video call.
     */
    set_video_enabled(enabled: boolean): boolean;
    /**
     * Starts an outgoing call and returns its time-ordered UUIDv7 call id.
     *
     * The offer is sent before locally gathered ICE candidates are released.
     * Only one active call is allowed, matching the WEB call overlay.
     */
    start_call(peer_account_id: string, conversation_id: string | null | undefined, with_video: boolean): Promise<string>;
    /**
     * Switches to the next browser camera, preserving the active call.
     */
    switch_camera(): Promise<boolean>;
}

/**
 * Browser WebSocket client. Call `start(token, deviceNumber)` and install
 * event handlers with the individual `set_on_*` methods before connecting.
 */
export class BrowserPushClient {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Acknowledges envelopes by UUID string. IDs are sent in batches of 128.
     */
    ack_envelopes(envelope_ids: any): Promise<any>;
    /**
     * Closes the connection and resolves after the browser reports close, or
     * after a two-second close deadline. Calling it repeatedly is safe.
     */
    close(): Promise<any>;
    /**
     * Creates a push client for an absolute `ws://`/`wss://` URL or a URL
     * relative to the current page. HTTP(S) URLs are converted to WS(S).
     */
    constructor(url: string);
    /**
     * Requests history from another active device. `target_device_number`
     * must be a non-zero u32 and at most 200 conversation UUIDs may be given.
     */
    request_history(target_device_number: number, conversation_ids: any): void;
    /**
     * Sends a nudge to the given account inside a conversation.
     */
    send_nudge(conversation_id: string, target_account_id: string): void;
    /**
     * Sends a typing indication for a conversation UUID.
     */
    send_typing(conversation_id: string): void;
    set_on_bot_callback_answered(callback?: Function | null): void;
    set_on_bot_message(callback?: Function | null): void;
    set_on_bot_message_deleted(callback?: Function | null): void;
    set_on_bot_message_edited(callback?: Function | null): void;
    set_on_callback_error(callback?: Function | null): void;
    set_on_channel_post(callback?: Function | null): void;
    set_on_connected(callback?: Function | null): void;
    set_on_conversation_expired(callback?: Function | null): void;
    set_on_conversation_updated(callback?: Function | null): void;
    set_on_delivery(callback?: Function | null): void;
    set_on_disconnected(callback?: Function | null): void;
    set_on_fatal_error(callback?: Function | null): void;
    set_on_folders_updated(callback?: Function | null): void;
    set_on_hello(callback?: Function | null): void;
    set_on_history_request_relay(callback?: Function | null): void;
    set_on_nudge(callback?: Function | null): void;
    set_on_nudge_result(callback?: Function | null): void;
    set_on_poll_deleted(callback?: Function | null): void;
    set_on_poll_updated(callback?: Function | null): void;
    set_on_pong(callback?: Function | null): void;
    set_on_presence(callback?: Function | null): void;
    set_on_protocol_error(callback?: Function | null): void;
    set_on_read_receipt(callback?: Function | null): void;
    set_on_receipt(callback?: Function | null): void;
    set_on_scheduled_cancelled(callback?: Function | null): void;
    set_on_scheduled_created(callback?: Function | null): void;
    set_on_server_error(callback?: Function | null): void;
    set_on_stopped(callback?: Function | null): void;
    set_on_transport_error(callback?: Function | null): void;
    set_on_typing(callback?: Function | null): void;
    /**
     * Opens the socket and resolves with the first ServerHello. Transient
     * initial connection failures are retried with the same backoff used for
     * reconnects after a successful ServerHello. Closing the client or a fatal
     * server error stops the retries and rejects this promise. An optional
     * AbortSignal can cancel a start while it is waiting for the first hello.
     */
    start(session_token: string, device_number: number, signal?: AbortSignal | null): Promise<any>;
    /**
     * Resolves when every frame in the input batch has been handed to Fetch's
     * WebSocket send queue. Input must be an array of WEB camelCase Envelope
     * objects: UUID strings for ids, hex ciphertext, numeric timestamps, and
     * the remaining fields shown in the crate README.
     */
    upload_envelopes(envelopes: any): Promise<any>;
    /**
     * True while the browser WebSocket has completed the ServerHello exchange.
     */
    readonly isConnected: boolean;
}

/**
 * Browser-side HTTP client. Rust owns the request policy and protobuf codec;
 * Fetch and browser-owned request bodies remain in the browser runtime.
 */
export class BrowserRestClient {
    free(): void;
    [Symbol.dispose](): void;
    constructor(api_base: string);
    /**
     * Sends a JSON/protobuf/bodyless REST request.
     *
     * `path` accepts the full `/api/v1/...` routes used by the web client,
     * `/health`, bot JSON routes, or an absolute HTTP(S) URL for storage.
     * `response_type` is `"json"` (default) or `"bytes"`.
     */
    request(method: string, path: string, body?: any | null, bearer?: string | null, signal?: AbortSignal | null, response_type?: string | null): Promise<any>;
    /**
     * Sends a raw browser `BodyInit` to a route registered as a raw upload.
     * Passing a Blob lets Fetch stream browser-owned file data without first
     * copying the entire file into Rust's linear memory.
     */
    request_raw(method: string, path: string, raw_body: any, content_type?: string | null, bearer?: string | null, signal?: AbortSignal | null, response_type?: string | null): Promise<any>;
    /**
     * Retries one HTTP 429 response when the server provides a valid
     * `Retry-After` value. Enabled by default.
     */
    setRetryOnRateLimit(enabled: boolean): void;
    /**
     * Sets the session's `X-Device-Number`. Pass null/undefined to omit it,
     * which is required for endpoints such as login before device creation.
     */
    set_device_number(device_number?: number | null): void;
    /**
     * Sets Fetch's total deadline, including response body download.
     */
    set_timeout_ms(timeout_ms: number): void;
}

/**
 * Owns browser peer connections and their media tracks.
 *
 * Keep one manager for the browser runtime. Calls are looked up by `call_id`,
 * so the application does not own peer-connection or track cleanup. The only
 * browser objects exposed to the application are stream references needed to
 * attach previews and remote audio/video to HTML media elements.
 */
export class BrowserRtcManager {
    free(): void;
    [Symbol.dispose](): void;
    /**
     * Applies the peer's answer and then applies queued remote ICE candidates.
     */
    accept_answer(call_id: string, remote_sdp: string): Promise<void>;
    /**
     * Acquires media matching the incoming offer, installs the offer, drains
     * any queued ICE candidates, creates an answer, and returns its local SDP.
     * Video is acquired only when the remote SDP contains a video m-line.
     */
    accept_offer(call_id: string, ice_servers: any, remote_sdp: string): Promise<string>;
    /**
     * Adds a remote ICE candidate. Candidates received before the call object
     * exists, or before its remote SDP is installed, are queued and drained in
     * arrival order after `accept_offer`/`accept_answer`.
     */
    add_remote_candidate(call_id: string, candidate: any): Promise<void>;
    /**
     * Closes the peer connection, stops local and remote tracks, clears queued
     * candidates, and detaches the registered browser event closures. Their
     * Rust storage is released after any callback currently on the stack exits.
     */
    close_call(call_id: string): void;
    /**
     * Acquires local audio and optional front-camera video, adds every track
     * before creating the offer, and returns the local SDP. Local ICE
     * candidates are emitted separately through `set_on_ice_candidate`.
     */
    create_offer(call_id: string, ice_servers: any, with_video: boolean): Promise<string>;
    /**
     * Returns the current local stream reference for a preview element.
     */
    local_stream(call_id: string): any;
    constructor();
    /**
     * Returns the current accumulated remote stream reference for a media
     * element. It is empty until the peer sends its first track.
     */
    remote_stream(call_id: string): any;
    /**
     * Mutes or unmutes every local microphone track. Returns whether at least
     * one local audio track was present.
     */
    set_audio_enabled(call_id: string, enabled: boolean): boolean;
    /**
     * Registers the callback fired when the media connection reaches
     * `connectionState == "connected"`. It receives `call_id`.
     */
    set_on_connected(callback?: Function | null): void;
    /**
     * Registers the callback fired once when ICE or connection state fails.
     * It receives `(call_id, detail)`.
     */
    set_on_failed(callback?: Function | null): void;
    /**
     * Registers the callback for each locally gathered ICE candidate.
     * The candidate is the browser's `RTCIceCandidateInit` JSON object.
     */
    set_on_ice_candidate(callback?: Function | null): void;
    /**
     * Registers the callback for a newly acquired local `MediaStream`.
     * The callback receives `(call_id, stream)`.
     */
    set_on_local_stream(callback?: Function | null): void;
    /**
     * Registers the callback for the accumulated remote `MediaStream`.
     * The callback receives `(call_id, stream)`.
     */
    set_on_remote_stream(callback?: Function | null): void;
    /**
     * Registers the callback fired when a remote video track arrives.
     * It receives `call_id`.
     */
    set_on_remote_video(callback?: Function | null): void;
    /**
     * Enables or disables every local camera track without stopping capture.
     */
    set_video_enabled(call_id: string, enabled: boolean): boolean;
    /**
     * Switches to the next enumerated camera, replaces the sender track without
     * renegotiation, updates the preview stream, and releases the previous
     * camera track. Returns `false` when there is no second usable camera.
     */
    switch_camera(call_id: string): Promise<boolean>;
}

/**
 * Clears the identity-change journal after WEB has presented the warning.
 */
export function clear_identity_changes(account_id: string): void;

/**
 * Creates or reuses this device's sender-key distribution for a conversation.
 */
export function create_sender_key_distribution(account_id: string, local_device_number: number, conversation_id: string): string;

/**
 * Decrypts a pairwise envelope and returns plaintext bytes encoded as hex.
 */
export function decrypt(account_id: string, sender_account_id: string, sender_device_number: number, local_device_number: number, ciphertext_hex: string, is_prekey_message: boolean): string;

/**
 * Encrypts bytes (encoded as hex) for one peer device. The result JSON matches
 * `src/wasm/types.ts` after the existing facade maps snake_case to camelCase.
 */
export function encrypt(account_id: string, peer_account_id: string, peer_device_number: number, local_device_number: number, plaintext_hex: string): string;

/**
 * Establishes an outbound Signal session using the WEB prekey bundle response.
 */
export function establish_session(account_id: string, peer_account_id: string, peer_device_number: number, local_device_number: number, bundle_json: string): void;

/**
 * Generates the attachment key and base nonce as JSON, preserving the
 * existing WEB bridge shape `{ key_hex, base_nonce_hex }`.
 */
export function generate_attachment_key(): string;

/**
 * Generates and stores the local identity, returning libsignal's serialized
 * keypair as hex. Use `local_identity_public` for the public value to register.
 */
export function generate_identity(account_id: string, registration_id: number): string;

/**
 * Generates an EC and Kyber one-time prekey pool, a signed EC prekey, and the
 * Kyber last-resort prekey. The JSON response is accepted by WEB's existing
 * prekey upload adapter.
 */
export function generate_prekeys(account_id: string, count: number): string;

/**
 * Decrypts a group message using the sender key received earlier.
 */
export function group_decrypt(account_id: string, sender_account_id: string, sender_device_number: number, ciphertext_hex: string): string;

/**
 * Encrypts a group payload under the sender key previously distributed for
 * this conversation.
 */
export function group_encrypt(account_id: string, local_device_number: number, conversation_id: string, plaintext_hex: string): string;

/**
 * Returns whether the account store has an outbound Signal session record for
 * one peer device. The browser API uses this only to decide whether the
 * server's single-use prekey bundle must be fetched before encryption.
 */
export function has_session(account_id: string, peer_account_id: string, peer_device_number: number): boolean;

/**
 * Returns identity-key changes awaiting user acknowledgement.
 */
export function identity_changes(account_id: string): string;

/**
 * Loads an identity previously returned by `generate_identity` or included
 * in a snapshot. The serialized representation is validated by libsignal.
 */
export function load_identity(account_id: string, identity_hex: string, registration_id: number): void;

/**
 * Returns the registered public identity key as hex.
 */
export function local_identity_public(account_id: string): string;

/**
 * Opens and authenticates one stored file chunk.
 */
export function open_chunk(key_hex: string, base_nonce_hex: string, chunk_index: bigint, sealed: Uint8Array): Uint8Array;

/**
 * Returns `pong`; also useful to check that the binding was instantiated.
 */
export function ping(): string;

/**
 * Returns locally-held prekey counts using the WEB facade's response fields.
 */
export function prekey_counts(account_id: string): string;

/**
 * Processes a pairwise-decrypted sender-key distribution envelope.
 */
export function process_sender_key_distribution(account_id: string, sender_account_id: string, sender_device_number: number, distribution_hex: string): void;

/**
 * Drops and frees all state held for one account.
 */
export function reset(account_id: string): void;

/**
 * Restores an opaque snapshot produced by this API or the existing WEB WASM.
 */
export function restore(account_id: string, snapshot_json: string): void;

/**
 * Seals one file chunk with the shared core ChaCha20-Poly1305 implementation.
 */
export function seal_chunk(key_hex: string, base_nonce_hex: string, chunk_index: bigint, plaintext: Uint8Array): Uint8Array;

/**
 * Serializes the account state in the snapshot schema already stored by WEB.
 */
export function snapshot(account_id: string): string;

/**
 * Keeps the legacy generated WASM package's startup export and panic diagnostics.
 */
export function start(): void;

export type InitInput = RequestInfo | URL | Response | BufferSource | WebAssembly.Module;

export interface InitOutput {
    readonly memory: WebAssembly.Memory;
    readonly __wbg_browserapi_free: (a: number, b: number) => void;
    readonly __wbg_browsercallmanager_free: (a: number, b: number) => void;
    readonly __wbg_browserpushclient_free: (a: number, b: number) => void;
    readonly __wbg_browserrestclient_free: (a: number, b: number) => void;
    readonly __wbg_browserrtcmanager_free: (a: number, b: number) => void;
    readonly browserapi_addChannelBot: (a: number, b: number) => number;
    readonly browserapi_addContact: (a: number, b: number) => number;
    readonly browserapi_addConversationToFolder: (a: number, b: number) => number;
    readonly browserapi_addGroupAddException: (a: number, b: number) => number;
    readonly browserapi_addGroupMember: (a: number, b: number) => number;
    readonly browserapi_addPollOption: (a: number, b: number) => number;
    readonly browserapi_addPostReaction: (a: number, b: number) => number;
    readonly browserapi_addPresenceException: (a: number, b: number) => number;
    readonly browserapi_addProfileException: (a: number, b: number) => number;
    readonly browserapi_answerBotCallbackQuery: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_archiveConversation: (a: number, b: number) => number;
    readonly browserapi_banGroupMember: (a: number, b: number) => number;
    readonly browserapi_beginConversationHistoryPageWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => number;
    readonly browserapi_beginSavedHistoryPageWorkflow: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly browserapi_blockAccount: (a: number, b: number) => number;
    readonly browserapi_buildMessagePayload: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly browserapi_canPublish: (a: number, b: number, c: number) => number;
    readonly browserapi_cancelAccountDeletion: (a: number) => number;
    readonly browserapi_cancelScheduled: (a: number, b: number) => number;
    readonly browserapi_checkHandleAvailability: (a: number, b: number) => number;
    readonly browserapi_claimAttachment: (a: number, b: number) => number;
    readonly browserapi_clearCallHistory: (a: number) => number;
    readonly browserapi_clearSession: (a: number) => void;
    readonly browserapi_clearStatus: (a: number) => number;
    readonly browserapi_commitHistoryReplayWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly browserapi_confirmAccountDeletion: (a: number, b: number) => number;
    readonly browserapi_createBot: (a: number) => number;
    readonly browserapi_createChannel: (a: number, b: number) => number;
    readonly browserapi_createChannelPost: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly browserapi_createDirectConversation: (a: number, b: number) => number;
    readonly browserapi_createFolder: (a: number, b: number) => number;
    readonly browserapi_createGroup: (a: number, b: number) => number;
    readonly browserapi_createInvite: (a: number, b: number) => number;
    readonly browserapi_createPoll: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_deleteAvatar: (a: number) => number;
    readonly browserapi_deleteBot: (a: number, b: number) => number;
    readonly browserapi_deleteCall: (a: number, b: number) => number;
    readonly browserapi_deleteChannel: (a: number, b: number) => number;
    readonly browserapi_deleteChannelAvatar: (a: number, b: number, c: number) => number;
    readonly browserapi_deleteChannelPost: (a: number, b: number) => number;
    readonly browserapi_deleteFolder: (a: number, b: number) => number;
    readonly browserapi_deleteGroup: (a: number, b: number) => number;
    readonly browserapi_deleteGroupAvatar: (a: number, b: number, c: number) => number;
    readonly browserapi_deletePoll: (a: number, b: number) => number;
    readonly browserapi_deletePollOption: (a: number, b: number) => number;
    readonly browserapi_disableTotp: (a: number, b: number) => number;
    readonly browserapi_discardHistoryReplayWorkflow: (a: number, b: number, c: number, d: number) => void;
    readonly browserapi_distributeGroupSenderKeyWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => number;
    readonly browserapi_editChannelPost: (a: number, b: number) => number;
    readonly browserapi_encryptForDevice: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => number;
    readonly browserapi_enrollTotp: (a: number) => number;
    readonly browserapi_fetchAttachmentChunk: (a: number, b: number, c: number) => number;
    readonly browserapi_finalizeAttachment: (a: number, b: number) => number;
    readonly browserapi_getAccountDeletionStatus: (a: number) => number;
    readonly browserapi_getAccountPresence: (a: number, b: number) => number;
    readonly browserapi_getAccountProfile: (a: number, b: number) => number;
    readonly browserapi_getAccountsBatch: (a: number, b: number) => number;
    readonly browserapi_getAllowNudges: (a: number) => number;
    readonly browserapi_getAttachmentChunks: (a: number, b: number) => number;
    readonly browserapi_getAvatarImage: (a: number, b: number) => number;
    readonly browserapi_getAvatarImageSource: (a: number, b: number) => number;
    readonly browserapi_getBotInfo: (a: number, b: number) => number;
    readonly browserapi_getBotUpdates: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_getChannel: (a: number, b: number) => number;
    readonly browserapi_getChannelAnalytics: (a: number, b: number) => number;
    readonly browserapi_getChannelByHandle: (a: number, b: number) => number;
    readonly browserapi_getChannelPost: (a: number, b: number) => number;
    readonly browserapi_getConversation: (a: number, b: number) => number;
    readonly browserapi_getConversationEnvelopes: (a: number, b: number) => number;
    readonly browserapi_getConversationReads: (a: number, b: number) => number;
    readonly browserapi_getDiscoverProfile: (a: number) => number;
    readonly browserapi_getDiscoverProfileDetails: (a: number, b: number) => number;
    readonly browserapi_getDmPolicy: (a: number) => number;
    readonly browserapi_getGroup: (a: number, b: number) => number;
    readonly browserapi_getGroupAddPolicy: (a: number) => number;
    readonly browserapi_getGroupByHandle: (a: number, b: number) => number;
    readonly browserapi_getHealth: (a: number) => number;
    readonly browserapi_getIceServers: (a: number) => number;
    readonly browserapi_getInvisible: (a: number) => number;
    readonly browserapi_getMe: (a: number) => number;
    readonly browserapi_getMetrics: (a: number) => number;
    readonly browserapi_getPeerBundle: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_getPoll: (a: number, b: number) => number;
    readonly browserapi_getPostDiscussion: (a: number, b: number) => number;
    readonly browserapi_getPrekeyStatus: (a: number) => number;
    readonly browserapi_getProfileFields: (a: number) => number;
    readonly browserapi_getProfilePrivacy: (a: number) => number;
    readonly browserapi_getPushVapidKey: (a: number) => number;
    readonly browserapi_getSavedConversation: (a: number) => number;
    readonly browserapi_getSavedMessages: (a: number, b: number) => number;
    readonly browserapi_hideDiscoverProfile: (a: number) => number;
    readonly browserapi_initAttachment: (a: number, b: number) => number;
    readonly browserapi_initiateAccountDeletion: (a: number) => number;
    readonly browserapi_joinByInvite: (a: number, b: number, c: number) => number;
    readonly browserapi_joinGroup: (a: number, b: number) => number;
    readonly browserapi_leaveConversation: (a: number, b: number) => number;
    readonly browserapi_listAllPostReactions: (a: number, b: number, c: number) => number;
    readonly browserapi_listBlocks: (a: number) => number;
    readonly browserapi_listBotMessages: (a: number, b: number) => number;
    readonly browserapi_listBots: (a: number) => number;
    readonly browserapi_listCalls: (a: number, b: number) => number;
    readonly browserapi_listChannelMembers: (a: number, b: number) => number;
    readonly browserapi_listChannelPosts: (a: number, b: number) => number;
    readonly browserapi_listContacts: (a: number) => number;
    readonly browserapi_listConversations: (a: number) => number;
    readonly browserapi_listDiscoverProfiles: (a: number, b: number) => number;
    readonly browserapi_listFolders: (a: number) => number;
    readonly browserapi_listGroupAddExceptions: (a: number) => number;
    readonly browserapi_listGroupBans: (a: number, b: number) => number;
    readonly browserapi_listGroupMembers: (a: number, b: number) => number;
    readonly browserapi_listInvites: (a: number, b: number) => number;
    readonly browserapi_listOwnDevices: (a: number) => number;
    readonly browserapi_listOwnedBots: (a: number) => number;
    readonly browserapi_listPeerDevices: (a: number, b: number) => number;
    readonly browserapi_listPinnedMessages: (a: number, b: number) => number;
    readonly browserapi_listPinnedPosts: (a: number, b: number) => number;
    readonly browserapi_listPolls: (a: number, b: number) => number;
    readonly browserapi_listPostReactions: (a: number, b: number) => number;
    readonly browserapi_listPresenceExceptions: (a: number) => number;
    readonly browserapi_listProfileExceptions: (a: number) => number;
    readonly browserapi_listPublicChannels: (a: number, b: number) => number;
    readonly browserapi_listPublicGroups: (a: number, b: number) => number;
    readonly browserapi_listScheduled: (a: number) => number;
    readonly browserapi_listSecurityEvents: (a: number, b: number) => number;
    readonly browserapi_listSessions: (a: number) => number;
    readonly browserapi_login: (a: number, b: number) => number;
    readonly browserapi_loginWithTotp: (a: number, b: number) => number;
    readonly browserapi_logout: (a: number) => number;
    readonly browserapi_markConversationRead: (a: number, b: number) => number;
    readonly browserapi_muteConversation: (a: number, b: number) => number;
    readonly browserapi_muteMember: (a: number, b: number) => number;
    readonly browserapi_new: (a: number, b: number, c: number) => void;
    readonly browserapi_pinChannelPost: (a: number, b: number) => number;
    readonly browserapi_pinMessage: (a: number, b: number) => number;
    readonly browserapi_pollBotUpdates: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly browserapi_putAttachmentChunk: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_receiveEnvelopeWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number) => number;
    readonly browserapi_recommendChunkSize: (a: number, b: number) => number;
    readonly browserapi_recordCall: (a: number, b: number) => number;
    readonly browserapi_register: (a: number, b: number) => number;
    readonly browserapi_registerDevice: (a: number, b: number) => number;
    readonly browserapi_releaseAttachment: (a: number, b: number) => number;
    readonly browserapi_releaseAvatarImageSource: (a: number, b: number, c: number, d: number) => void;
    readonly browserapi_removeChannelMember: (a: number, b: number) => number;
    readonly browserapi_removeContact: (a: number, b: number) => number;
    readonly browserapi_removeConversationFromFolder: (a: number, b: number) => number;
    readonly browserapi_removeGroupAddException: (a: number, b: number) => number;
    readonly browserapi_removeGroupMember: (a: number, b: number) => number;
    readonly browserapi_removeGroupMemberTag: (a: number, b: number) => number;
    readonly browserapi_removePostReaction: (a: number, b: number) => number;
    readonly browserapi_removePresenceException: (a: number, b: number) => number;
    readonly browserapi_removeProfileException: (a: number, b: number) => number;
    readonly browserapi_resolveHandle: (a: number, b: number) => number;
    readonly browserapi_resolveHandles: (a: number, b: number) => number;
    readonly browserapi_revokeAllSessions: (a: number) => number;
    readonly browserapi_revokeDevice: (a: number, b: number) => number;
    readonly browserapi_revokeInvite: (a: number, b: number) => number;
    readonly browserapi_revokeSession: (a: number, b: number) => number;
    readonly browserapi_rotateBotToken: (a: number, b: number) => number;
    readonly browserapi_saveDiscoverProfile: (a: number, b: number) => number;
    readonly browserapi_searchContacts: (a: number, b: number) => number;
    readonly browserapi_searchGlobal: (a: number, b: number) => number;
    readonly browserapi_sendAttachmentKeyWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number, n: number, o: number) => number;
    readonly browserapi_sendBotMessage: (a: number, b: number) => number;
    readonly browserapi_sendGroupMessageWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number) => number;
    readonly browserapi_sendHistoryWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => number;
    readonly browserapi_sendMessageActionWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number) => number;
    readonly browserapi_sendMessageWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number) => number;
    readonly browserapi_sendSavedMessageWorkflow: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number) => number;
    readonly browserapi_setAllowNudges: (a: number, b: number) => number;
    readonly browserapi_setBotHandle: (a: number, b: number) => number;
    readonly browserapi_setChannelHandle: (a: number, b: number) => number;
    readonly browserapi_setChannelMemberRole: (a: number, b: number) => number;
    readonly browserapi_setChannelPublic: (a: number, b: number) => number;
    readonly browserapi_setConversationNotificationLevel: (a: number, b: number) => number;
    readonly browserapi_setDmPolicy: (a: number, b: number) => number;
    readonly browserapi_setGroupAddPolicy: (a: number, b: number) => number;
    readonly browserapi_setGroupHandle: (a: number, b: number) => number;
    readonly browserapi_setGroupMemberTag: (a: number, b: number) => number;
    readonly browserapi_setInvisible: (a: number, b: number) => number;
    readonly browserapi_setLinkedGroup: (a: number, b: number) => number;
    readonly browserapi_setMemberRole: (a: number, b: number) => number;
    readonly browserapi_setMutationCallback: (a: number, b: number) => void;
    readonly browserapi_setProfileFields: (a: number, b: number) => number;
    readonly browserapi_setProfileHidden: (a: number, b: number) => number;
    readonly browserapi_setProfileHiddenFromSearch: (a: number, b: number) => number;
    readonly browserapi_setRetryOnRateLimit: (a: number, b: number) => void;
    readonly browserapi_setSession: (a: number, b: number, c: number, d: number) => void;
    readonly browserapi_setStatus: (a: number, b: number) => number;
    readonly browserapi_setTimeoutMs: (a: number, b: number, c: number) => void;
    readonly browserapi_setUsername: (a: number, b: number) => number;
    readonly browserapi_stopPoll: (a: number, b: number) => number;
    readonly browserapi_subscribeChannel: (a: number, b: number) => number;
    readonly browserapi_subscribePush: (a: number, b: number) => number;
    readonly browserapi_transferChannelOwnership: (a: number, b: number) => number;
    readonly browserapi_transferGroupOwnership: (a: number, b: number) => number;
    readonly browserapi_unarchiveConversation: (a: number, b: number) => number;
    readonly browserapi_unbanGroupMember: (a: number, b: number) => number;
    readonly browserapi_unblockAccount: (a: number, b: number) => number;
    readonly browserapi_unmuteConversation: (a: number, b: number) => number;
    readonly browserapi_unpinChannelPost: (a: number, b: number) => number;
    readonly browserapi_unpinMessage: (a: number, b: number) => number;
    readonly browserapi_unsubscribeChannel: (a: number, b: number) => number;
    readonly browserapi_unsubscribePush: (a: number, b: number, c: number) => number;
    readonly browserapi_updateFolder: (a: number, b: number) => number;
    readonly browserapi_updateGroup: (a: number, b: number) => number;
    readonly browserapi_uploadAvatar: (a: number, b: number) => number;
    readonly browserapi_uploadChannelAvatar: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_uploadGroupAvatar: (a: number, b: number, c: number, d: number) => number;
    readonly browserapi_uploadPrekeys: (a: number, b: number) => number;
    readonly browserapi_verifyTotpEnrollment: (a: number, b: number) => number;
    readonly browserapi_votePoll: (a: number, b: number) => number;
    readonly browsercallmanager_accept_call: (a: number) => number;
    readonly browsercallmanager_active_call: (a: number) => number;
    readonly browsercallmanager_close: (a: number) => void;
    readonly browsercallmanager_decline_call: (a: number, b: number) => void;
    readonly browsercallmanager_handle_signal: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly browsercallmanager_hang_up: (a: number, b: number) => void;
    readonly browsercallmanager_new: (a: number, b: number, c: number, d: number) => void;
    readonly browsercallmanager_set_finished_incoming_check: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_call_connected: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_call_ended: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_call_failed: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_call_rejected: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_incoming_call: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_local_stream: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_outgoing_call: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_phase_changed: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_remote_stream: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_remote_video: (a: number, b: number) => void;
    readonly browsercallmanager_set_on_signal_failed: (a: number, b: number) => void;
    readonly browsercallmanager_set_video_enabled: (a: number, b: number, c: number) => void;
    readonly browsercallmanager_start_call: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly browsercallmanager_switch_camera: (a: number) => number;
    readonly browserpushclient_ack_envelopes: (a: number, b: number) => number;
    readonly browserpushclient_close: (a: number) => number;
    readonly browserpushclient_isConnected: (a: number) => number;
    readonly browserpushclient_new: (a: number, b: number, c: number) => void;
    readonly browserpushclient_request_history: (a: number, b: number, c: number, d: number) => void;
    readonly browserpushclient_send_nudge: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly browserpushclient_send_typing: (a: number, b: number, c: number, d: number) => void;
    readonly browserpushclient_set_on_bot_callback_answered: (a: number, b: number) => void;
    readonly browserpushclient_set_on_bot_message: (a: number, b: number) => void;
    readonly browserpushclient_set_on_bot_message_deleted: (a: number, b: number) => void;
    readonly browserpushclient_set_on_bot_message_edited: (a: number, b: number) => void;
    readonly browserpushclient_set_on_callback_error: (a: number, b: number) => void;
    readonly browserpushclient_set_on_channel_post: (a: number, b: number) => void;
    readonly browserpushclient_set_on_connected: (a: number, b: number) => void;
    readonly browserpushclient_set_on_conversation_expired: (a: number, b: number) => void;
    readonly browserpushclient_set_on_conversation_updated: (a: number, b: number) => void;
    readonly browserpushclient_set_on_delivery: (a: number, b: number) => void;
    readonly browserpushclient_set_on_disconnected: (a: number, b: number) => void;
    readonly browserpushclient_set_on_fatal_error: (a: number, b: number) => void;
    readonly browserpushclient_set_on_folders_updated: (a: number, b: number) => void;
    readonly browserpushclient_set_on_hello: (a: number, b: number) => void;
    readonly browserpushclient_set_on_history_request_relay: (a: number, b: number) => void;
    readonly browserpushclient_set_on_nudge: (a: number, b: number) => void;
    readonly browserpushclient_set_on_nudge_result: (a: number, b: number) => void;
    readonly browserpushclient_set_on_poll_deleted: (a: number, b: number) => void;
    readonly browserpushclient_set_on_poll_updated: (a: number, b: number) => void;
    readonly browserpushclient_set_on_pong: (a: number, b: number) => void;
    readonly browserpushclient_set_on_presence: (a: number, b: number) => void;
    readonly browserpushclient_set_on_protocol_error: (a: number, b: number) => void;
    readonly browserpushclient_set_on_read_receipt: (a: number, b: number) => void;
    readonly browserpushclient_set_on_receipt: (a: number, b: number) => void;
    readonly browserpushclient_set_on_scheduled_cancelled: (a: number, b: number) => void;
    readonly browserpushclient_set_on_scheduled_created: (a: number, b: number) => void;
    readonly browserpushclient_set_on_server_error: (a: number, b: number) => void;
    readonly browserpushclient_set_on_stopped: (a: number, b: number) => void;
    readonly browserpushclient_set_on_transport_error: (a: number, b: number) => void;
    readonly browserpushclient_set_on_typing: (a: number, b: number) => void;
    readonly browserpushclient_start: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly browserpushclient_upload_envelopes: (a: number, b: number) => number;
    readonly browserrestclient_new: (a: number, b: number, c: number) => void;
    readonly browserrestclient_request: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number) => number;
    readonly browserrestclient_request_raw: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number, k: number, l: number, m: number) => number;
    readonly browserrestclient_setRetryOnRateLimit: (a: number, b: number) => void;
    readonly browserrestclient_set_device_number: (a: number, b: number) => void;
    readonly browserrestclient_set_timeout_ms: (a: number, b: number, c: number) => void;
    readonly browserrtcmanager_accept_answer: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly browserrtcmanager_accept_offer: (a: number, b: number, c: number, d: number, e: number, f: number) => number;
    readonly browserrtcmanager_add_remote_candidate: (a: number, b: number, c: number, d: number) => number;
    readonly browserrtcmanager_close_call: (a: number, b: number, c: number, d: number) => void;
    readonly browserrtcmanager_create_offer: (a: number, b: number, c: number, d: number, e: number) => number;
    readonly browserrtcmanager_local_stream: (a: number, b: number, c: number, d: number) => void;
    readonly browserrtcmanager_new: () => number;
    readonly browserrtcmanager_remote_stream: (a: number, b: number, c: number, d: number) => void;
    readonly browserrtcmanager_set_audio_enabled: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly browserrtcmanager_set_on_connected: (a: number, b: number) => void;
    readonly browserrtcmanager_set_on_failed: (a: number, b: number) => void;
    readonly browserrtcmanager_set_on_ice_candidate: (a: number, b: number) => void;
    readonly browserrtcmanager_set_on_local_stream: (a: number, b: number) => void;
    readonly browserrtcmanager_set_on_remote_stream: (a: number, b: number) => void;
    readonly browserrtcmanager_set_on_remote_video: (a: number, b: number) => void;
    readonly browserrtcmanager_set_video_enabled: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly browserrtcmanager_switch_camera: (a: number, b: number, c: number) => number;
    readonly clear_identity_changes: (a: number, b: number) => void;
    readonly create_sender_key_distribution: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly decrypt: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number, j: number) => void;
    readonly encrypt: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => void;
    readonly establish_session: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number, i: number) => void;
    readonly generate_attachment_key: (a: number) => void;
    readonly generate_identity: (a: number, b: number, c: number, d: number) => void;
    readonly generate_prekeys: (a: number, b: number, c: number, d: number) => void;
    readonly group_decrypt: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => void;
    readonly group_encrypt: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => void;
    readonly has_session: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly identity_changes: (a: number, b: number, c: number) => void;
    readonly load_identity: (a: number, b: number, c: number, d: number, e: number, f: number) => void;
    readonly local_identity_public: (a: number, b: number, c: number) => void;
    readonly open_chunk: (a: number, b: number, c: number, d: number, e: number, f: bigint, g: number, h: number) => void;
    readonly ping: (a: number) => void;
    readonly prekey_counts: (a: number, b: number, c: number) => void;
    readonly process_sender_key_distribution: (a: number, b: number, c: number, d: number, e: number, f: number, g: number, h: number) => void;
    readonly reset: (a: number, b: number) => void;
    readonly restore: (a: number, b: number, c: number, d: number, e: number) => void;
    readonly seal_chunk: (a: number, b: number, c: number, d: number, e: number, f: bigint, g: number, h: number) => void;
    readonly snapshot: (a: number, b: number, c: number) => void;
    readonly start: () => void;
    readonly __wasm_bindgen_func_elem_3138: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_3152: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_638: (a: number, b: number, c: number, d: number) => void;
    readonly __wasm_bindgen_func_elem_640: (a: number, b: number, c: number) => void;
    readonly __wasm_bindgen_func_elem_640_323: (a: number, b: number, c: number) => void;
    readonly __wasm_bindgen_func_elem_640_324: (a: number, b: number, c: number) => void;
    readonly __wasm_bindgen_func_elem_640_325: (a: number, b: number, c: number) => void;
    readonly __wasm_bindgen_func_elem_644: (a: number, b: number) => void;
    readonly __wbindgen_export: (a: number, b: number) => number;
    readonly __wbindgen_export2: (a: number, b: number, c: number, d: number) => number;
    readonly __wbindgen_export3: (a: number) => void;
    readonly __wbindgen_export4: (a: number, b: number, c: number) => void;
    readonly __wbindgen_export5: (a: number, b: number) => void;
    readonly __wbindgen_add_to_stack_pointer: (a: number) => number;
    readonly __wbindgen_start: () => void;
}

export type SyncInitInput = BufferSource | WebAssembly.Module;

/**
 * Instantiates the given `module`, which can either be bytes or
 * a precompiled `WebAssembly.Module`.
 *
 * @param {{ module: SyncInitInput }} module - Passing `SyncInitInput` directly is deprecated.
 *
 * @returns {InitOutput}
 */
export function initSync(module: { module: SyncInitInput } | SyncInitInput): InitOutput;

/**
 * If `module_or_path` is {RequestInfo} or {URL}, makes a request and
 * for everything else, calls `WebAssembly.instantiate` directly.
 *
 * @param {{ module_or_path: InitInput | Promise<InitInput> }} module_or_path - Passing `InitInput` directly is deprecated.
 *
 * @returns {Promise<InitOutput>}
 */
export default function __wbg_init (module_or_path?: { module_or_path: InitInput | Promise<InitInput> } | InitInput | Promise<InitInput>): Promise<InitOutput>;
