/* @ts-self-types="./friendshub_core_wasm.d.ts" */

export class BrowserApi {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BrowserApiFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_browserapi_free(ptr, 0);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addChannelBot(input) {
        const ret = wasm.browserapi_addChannelBot(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addContact(input) {
        const ret = wasm.browserapi_addContact(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addConversationToFolder(input) {
        const ret = wasm.browserapi_addConversationToFolder(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addGroupAddException(input) {
        const ret = wasm.browserapi_addGroupAddException(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addGroupMember(input) {
        const ret = wasm.browserapi_addGroupMember(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addPollOption(input) {
        const ret = wasm.browserapi_addPollOption(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addPostReaction(input) {
        const ret = wasm.browserapi_addPostReaction(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addPresenceException(input) {
        const ret = wasm.browserapi_addPresenceException(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    addProfileException(input) {
        const ret = wasm.browserapi_addProfileException(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Calls the JSON-only Bot API callback-answer endpoint using its bot token.
     * @param {string} token
     * @param {any} input
     * @returns {Promise<any>}
     */
    answerBotCallbackQuery(token, input) {
        const ptr0 = passStringToWasm0(token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_answerBotCallbackQuery(this.__wbg_ptr, ptr0, len0, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    archiveConversation(input) {
        const ret = wasm.browserapi_archiveConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    banGroupMember(input) {
        const ret = wasm.browserapi_banGroupMember(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Fetches and decrypts one conversation HTTP-history page in an isolated
     * Signal store. `known_envelope_ids` must come from the host database. The
     * returned replay token is not committed until
     * `commitHistoryReplayWorkflow` confirms one durable host transaction.
     * @param {string} account_id
     * @param {string} conversation_id
     * @param {any} query
     * @param {any} known_envelope_ids
     * @returns {Promise<any>}
     */
    beginConversationHistoryPageWorkflow(account_id, conversation_id, query, known_envelope_ids) {
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_beginConversationHistoryPageWorkflow(this.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(query), addHeapObject(known_envelope_ids));
        return takeObject(ret);
    }
    /**
     * Fetches and decrypts the current device's Saved Messages HTTP-history
     * page. Rust resolves `/saved` and `/saved/messages`; the caller supplies
     * the same IndexedDB known-ID snapshot used for conversation history.
     * @param {string} account_id
     * @param {any} query
     * @param {any} known_envelope_ids
     * @returns {Promise<any>}
     */
    beginSavedHistoryPageWorkflow(account_id, query, known_envelope_ids) {
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_beginSavedHistoryPageWorkflow(this.__wbg_ptr, ptr0, len0, addHeapObject(query), addHeapObject(known_envelope_ids));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    blockAccount(input) {
        const ret = wasm.browserapi_blockAccount(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Builds WEB's encrypted message payload with the stable message id and
     * Unix-seconds timestamp supplied by the caller. Returns UTF-8 JSON hex,
     * ready for the Signal encrypt operation.
     * @param {string} message_id
     * @param {any} draft
     * @param {number} created_at
     * @returns {string}
     */
    buildMessagePayload(message_id, draft, created_at) {
        let deferred3_0;
        let deferred3_1;
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(message_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserapi_buildMessagePayload(retptr, this.__wbg_ptr, ptr0, len0, addHeapObject(draft), created_at);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
            var ptr2 = r0;
            var len2 = r1;
            if (r3) {
                ptr2 = 0; len2 = 0;
                throw takeObject(r2);
            }
            deferred3_0 = ptr2;
            deferred3_1 = len2;
            return getStringFromWasm0(ptr2, len2);
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
            wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
        }
    }
    /**
     * Returns only the channel publication permission boolean.
     * @param {string} channel_id
     * @returns {Promise<any>}
     */
    canPublish(channel_id) {
        const ptr0 = passStringToWasm0(channel_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_canPublish(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    cancelAccountDeletion() {
        const ret = wasm.browserapi_cancelAccountDeletion(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    cancelScheduled(input) {
        const ret = wasm.browserapi_cancelScheduled(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    checkHandleAvailability(input) {
        const ret = wasm.browserapi_checkHandleAvailability(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    claimAttachment(input) {
        const ret = wasm.browserapi_claimAttachment(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    clearCallHistory() {
        const ret = wasm.browserapi_clearCallHistory(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Clears the account session and device routing number.
     */
    clearSession() {
        wasm.browserapi_clearSession(this.__wbg_ptr);
    }
    /**
     * @returns {Promise<any>}
     */
    clearStatus() {
        const ret = wasm.browserapi_clearStatus(this.__wbg_ptr);
        return takeObject(ret);
    }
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
     * @param {string} account_id
     * @param {string} replay_token
     * @param {Function} persist_history_transaction
     * @returns {Promise<any>}
     */
    commitHistoryReplayWorkflow(account_id, replay_token, persist_history_transaction) {
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(replay_token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_commitHistoryReplayWorkflow(this.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(persist_history_transaction));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    confirmAccountDeletion(input) {
        const ret = wasm.browserapi_confirmAccountDeletion(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    createBot() {
        const ret = wasm.browserapi_createBot(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Creates a channel post with WEB's required `Idempotency-Key` header.
     * @param {string} channel_id
     * @param {any} input
     * @param {string} idempotency_key
     * @returns {Promise<any>}
     */
    createChannelPost(channel_id, input, idempotency_key) {
        const ptr0 = passStringToWasm0(channel_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(idempotency_key, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_createChannelPost(this.__wbg_ptr, ptr0, len0, addHeapObject(input), ptr1, len1);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    createChannel(input) {
        const ret = wasm.browserapi_createChannel(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    createDirectConversation(input) {
        const ret = wasm.browserapi_createDirectConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    createFolder(input) {
        const ret = wasm.browserapi_createFolder(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    createGroup(input) {
        const ret = wasm.browserapi_createGroup(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    createInvite(input) {
        const ret = wasm.browserapi_createInvite(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Creates a poll in a conversation using WEB's request shape.
     * @param {string} conversation_id
     * @param {any} input
     * @returns {Promise<any>}
     */
    createPoll(conversation_id, input) {
        const ptr0 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_createPoll(this.__wbg_ptr, ptr0, len0, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    deleteAvatar() {
        const ret = wasm.browserapi_deleteAvatar(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deleteBot(input) {
        const ret = wasm.browserapi_deleteBot(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deleteCall(input) {
        const ret = wasm.browserapi_deleteCall(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {string} channel_id
     * @returns {Promise<any>}
     */
    deleteChannelAvatar(channel_id) {
        const ptr0 = passStringToWasm0(channel_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_deleteChannelAvatar(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deleteChannelPost(input) {
        const ret = wasm.browserapi_deleteChannelPost(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deleteChannel(input) {
        const ret = wasm.browserapi_deleteChannel(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deleteFolder(input) {
        const ret = wasm.browserapi_deleteFolder(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {string} group_id
     * @returns {Promise<any>}
     */
    deleteGroupAvatar(group_id) {
        const ptr0 = passStringToWasm0(group_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_deleteGroupAvatar(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deleteGroup(input) {
        const ret = wasm.browserapi_deleteGroup(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deletePollOption(input) {
        const ret = wasm.browserapi_deletePollOption(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    deletePoll(input) {
        const ret = wasm.browserapi_deletePoll(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    disableTotp(input) {
        const ret = wasm.browserapi_disableTotp(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Discards a staged HTTP-history page that the host did not persist.
     * @param {string} replay_token
     * @returns {any}
     */
    discardHistoryReplayWorkflow(replay_token) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(replay_token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserapi_discardHistoryReplayWorkflow(retptr, this.__wbg_ptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return takeObject(r0);
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Distributes a sender-key message to every current non-self member
     * device. Calling this directly is useful when a group is created before
     * its first message; group-message workflow also performs this step.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {string} conversation_id
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    distributeGroupSenderKeyWorkflow(push, account_id, conversation_id, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_distributeGroupSenderKeyWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    editChannelPost(input) {
        const ret = wasm.browserapi_editChannelPost(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Encrypts one payload for a peer device. A fresh one-time prekey bundle
     * is fetched and consumed only when no Signal session exists locally.
     * The result uses WEB's `{ ciphertextHex, isPrekeyMessage }` contract.
     * @param {string} account_id
     * @param {string} peer_account_id
     * @param {number} peer_device_number
     * @param {number} local_device_number
     * @param {string} plaintext_hex
     * @returns {Promise<any>}
     */
    encryptForDevice(account_id, peer_account_id, peer_device_number, local_device_number, plaintext_hex) {
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(peer_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(plaintext_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_encryptForDevice(this.__wbg_ptr, ptr0, len0, ptr1, len1, peer_device_number, local_device_number, ptr2, len2);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    enrollTotp() {
        const ret = wasm.browserapi_enrollTotp(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {string} download_url
     * @returns {Promise<any>}
     */
    fetchAttachmentChunk(download_url) {
        const ptr0 = passStringToWasm0(download_url, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_fetchAttachmentChunk(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    finalizeAttachment(input) {
        const ret = wasm.browserapi_finalizeAttachment(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getAccountDeletionStatus() {
        const ret = wasm.browserapi_getAccountDeletionStatus(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getAccountPresence(input) {
        const ret = wasm.browserapi_getAccountPresence(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getAccountProfile(input) {
        const ret = wasm.browserapi_getAccountProfile(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Loads all account summaries in WEB's 200-ID batches.
     * @param {any} account_ids
     * @returns {Promise<any>}
     */
    getAccountsBatch(account_ids) {
        const ret = wasm.browserapi_getAccountsBatch(this.__wbg_ptr, addHeapObject(account_ids));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getAllowNudges() {
        const ret = wasm.browserapi_getAllowNudges(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getAttachmentChunks(input) {
        const ret = wasm.browserapi_getAttachmentChunks(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Returns a browser-renderable avatar source while keeping URL policy and
     * object-URL memory ownership inside friendshub-core.
     *
     * Public account avatars use the API URL directly because the API redirects
     * them to object storage, whose response may not allow CORS reads. Other
     * avatar routes are fetched by core and returned as a library-owned Blob URL.
     * @param {any} input
     * @returns {Promise<any>}
     */
    getAvatarImageSource(input) {
        const ret = wasm.browserapi_getAvatarImageSource(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Fetches an account or conversation image as bytes without browser caching.
     * The BrowserRestClient only attaches session headers to a relative path
     * or a same-origin URL normalized to one; cross-origin signed URLs remain
     * credential-free.
     * @param {any} input
     * @returns {Promise<any>}
     */
    getAvatarImage(input) {
        const ret = wasm.browserapi_getAvatarImage(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getBotInfo(input) {
        const ret = wasm.browserapi_getBotInfo(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Calls the JSON-only Bot API endpoint using its bot token.
     * @param {string} token
     * @param {any} input
     * @returns {Promise<any>}
     */
    getBotUpdates(token, input) {
        const ptr0 = passStringToWasm0(token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_getBotUpdates(this.__wbg_ptr, ptr0, len0, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getChannelAnalytics(input) {
        const ret = wasm.browserapi_getChannelAnalytics(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getChannelByHandle(input) {
        const ret = wasm.browserapi_getChannelByHandle(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getChannelPost(input) {
        const ret = wasm.browserapi_getChannelPost(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getChannel(input) {
        const ret = wasm.browserapi_getChannel(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getConversationEnvelopes(input) {
        const ret = wasm.browserapi_getConversationEnvelopes(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getConversationReads(input) {
        const ret = wasm.browserapi_getConversationReads(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getConversation(input) {
        const ret = wasm.browserapi_getConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getDiscoverProfileDetails(input) {
        const ret = wasm.browserapi_getDiscoverProfileDetails(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getDiscoverProfile() {
        const ret = wasm.browserapi_getDiscoverProfile(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getDmPolicy() {
        const ret = wasm.browserapi_getDmPolicy(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getGroupAddPolicy() {
        const ret = wasm.browserapi_getGroupAddPolicy(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getGroupByHandle(input) {
        const ret = wasm.browserapi_getGroupByHandle(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getGroup(input) {
        const ret = wasm.browserapi_getGroup(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getHealth() {
        const ret = wasm.browserapi_getHealth(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getIceServers() {
        const ret = wasm.browserapi_getIceServers(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getInvisible() {
        const ret = wasm.browserapi_getInvisible(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getMe() {
        const ret = wasm.browserapi_getMe(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getMetrics() {
        const ret = wasm.browserapi_getMetrics(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Returns the peer prekey bundle with its wire keys intact, as WEB expects.
     * @param {string} peer_account_id
     * @param {number} device_number
     * @returns {Promise<any>}
     */
    getPeerBundle(peer_account_id, device_number) {
        const ptr0 = passStringToWasm0(peer_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_getPeerBundle(this.__wbg_ptr, ptr0, len0, device_number);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getPoll(input) {
        const ret = wasm.browserapi_getPoll(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    getPostDiscussion(input) {
        const ret = wasm.browserapi_getPostDiscussion(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getPrekeyStatus() {
        const ret = wasm.browserapi_getPrekeyStatus(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getProfileFields() {
        const ret = wasm.browserapi_getProfileFields(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getProfilePrivacy() {
        const ret = wasm.browserapi_getProfilePrivacy(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Returns the public VAPID key. A missing endpoint or an empty server key
     * means Web Push is disabled for this deployment and returns `null`.
     * @returns {Promise<any>}
     */
    getPushVapidKey() {
        const ret = wasm.browserapi_getPushVapidKey(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    getSavedConversation() {
        const ret = wasm.browserapi_getSavedConversation(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Returns full encrypted-message history for the current device.
     * @param {any} input
     * @returns {Promise<any>}
     */
    getSavedMessages(input) {
        const ret = wasm.browserapi_getSavedMessages(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    hideDiscoverProfile() {
        const ret = wasm.browserapi_hideDiscoverProfile(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    initAttachment(input) {
        const ret = wasm.browserapi_initAttachment(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    initiateAccountDeletion() {
        const ret = wasm.browserapi_initiateAccountDeletion(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Resolves an invite and returns its conversation ID, matching WEB.
     * @param {string} token
     * @returns {Promise<any>}
     */
    joinByInvite(token) {
        const ptr0 = passStringToWasm0(token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_joinByInvite(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    joinGroup(input) {
        const ret = wasm.browserapi_joinGroup(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    leaveConversation(input) {
        const ret = wasm.browserapi_leaveConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Fetches all post reactions in pages of 200, matching WEB's helper.
     * @param {string} post_id
     * @returns {Promise<any>}
     */
    listAllPostReactions(post_id) {
        const ptr0 = passStringToWasm0(post_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_listAllPostReactions(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listBlocks() {
        const ret = wasm.browserapi_listBlocks(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listBotMessages(input) {
        const ret = wasm.browserapi_listBotMessages(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listBots() {
        const ret = wasm.browserapi_listBots(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listCalls(input) {
        const ret = wasm.browserapi_listCalls(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listChannelMembers(input) {
        const ret = wasm.browserapi_listChannelMembers(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listChannelPosts(input) {
        const ret = wasm.browserapi_listChannelPosts(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listContacts() {
        const ret = wasm.browserapi_listContacts(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listConversations() {
        const ret = wasm.browserapi_listConversations(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listDiscoverProfiles(input) {
        const ret = wasm.browserapi_listDiscoverProfiles(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listFolders() {
        const ret = wasm.browserapi_listFolders(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listGroupAddExceptions() {
        const ret = wasm.browserapi_listGroupAddExceptions(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listGroupBans(input) {
        const ret = wasm.browserapi_listGroupBans(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listGroupMembers(input) {
        const ret = wasm.browserapi_listGroupMembers(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listInvites(input) {
        const ret = wasm.browserapi_listInvites(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listOwnDevices() {
        const ret = wasm.browserapi_listOwnDevices(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listOwnedBots() {
        const ret = wasm.browserapi_listOwnedBots(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPeerDevices(input) {
        const ret = wasm.browserapi_listPeerDevices(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPinnedMessages(input) {
        const ret = wasm.browserapi_listPinnedMessages(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPinnedPosts(input) {
        const ret = wasm.browserapi_listPinnedPosts(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPolls(input) {
        const ret = wasm.browserapi_listPolls(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPostReactions(input) {
        const ret = wasm.browserapi_listPostReactions(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listPresenceExceptions() {
        const ret = wasm.browserapi_listPresenceExceptions(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listProfileExceptions() {
        const ret = wasm.browserapi_listProfileExceptions(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPublicChannels(input) {
        const ret = wasm.browserapi_listPublicChannels(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listPublicGroups(input) {
        const ret = wasm.browserapi_listPublicGroups(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listScheduled() {
        const ret = wasm.browserapi_listScheduled(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    listSecurityEvents(input) {
        const ret = wasm.browserapi_listSecurityEvents(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    listSessions() {
        const ret = wasm.browserapi_listSessions(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    loginWithTotp(input) {
        const ret = wasm.browserapi_loginWithTotp(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    login(input) {
        const ret = wasm.browserapi_login(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @returns {Promise<any>}
     */
    logout() {
        const ret = wasm.browserapi_logout(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    markConversationRead(input) {
        const ret = wasm.browserapi_markConversationRead(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    muteConversation(input) {
        const ret = wasm.browserapi_muteConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    muteMember(input) {
        const ret = wasm.browserapi_muteMember(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Creates the operation-oriented API using the same `/api/v1` base URL as
     * [`BrowserRestClient`]. Authentication is set later with `setSession`.
     * @param {string} api_base
     */
    constructor(api_base) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(api_base, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserapi_new(retptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            this.__wbg_ptr = r0;
            BrowserApiFinalization.register(this, this.__wbg_ptr, this);
            return this;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    pinChannelPost(input) {
        const ret = wasm.browserapi_pinChannelPost(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    pinMessage(input) {
        const ret = wasm.browserapi_pinMessage(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Repeatedly long-polls JSON bot updates. Each update is acknowledged by
     * advancing `offset` only after the awaited callback succeeds. Aborting
     * the supplied signal resolves with the last fully handled update ID.
     * @param {string} token
     * @param {any} input
     * @param {Function} on_update
     * @param {Function | null} [on_offset]
     * @returns {Promise<any>}
     */
    pollBotUpdates(token, input, on_update, on_offset) {
        const ptr0 = passStringToWasm0(token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_pollBotUpdates(this.__wbg_ptr, ptr0, len0, addHeapObject(input), addHeapObject(on_update), isLikeNone(on_offset) ? 0 : addHeapObject(on_offset));
        return takeObject(ret);
    }
    /**
     * @param {string} upload_url
     * @param {Uint8Array} sealed
     * @returns {Promise<any>}
     */
    putAttachmentChunk(upload_url, sealed) {
        const ptr0 = passStringToWasm0(upload_url, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_putAttachmentChunk(this.__wbg_ptr, ptr0, len0, addHeapObject(sealed));
        return takeObject(ret);
    }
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
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {number} local_device_number
     * @param {any} delivered_envelope
     * @param {Function} receive_transaction
     * @returns {Promise<any>}
     */
    receiveEnvelopeWorkflow(push, account_id, local_device_number, delivered_envelope, receive_transaction) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_receiveEnvelopeWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, local_device_number, addHeapObject(delivered_envelope), addHeapObject(receive_transaction));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    recommendChunkSize(input) {
        const ret = wasm.browserapi_recommendChunkSize(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    recordCall(input) {
        const ret = wasm.browserapi_recordCall(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Registers the current device using the session token without sending a
     * device-routing header, matching WEB's `registerDevice` request.
     * @param {any} input
     * @returns {Promise<any>}
     */
    registerDevice(input) {
        const ret = wasm.browserapi_registerDevice(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    register(input) {
        const ret = wasm.browserapi_register(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    releaseAttachment(input) {
        const ret = wasm.browserapi_releaseAttachment(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Releases an image source created by `getAvatarImageSource`.
     * @param {string} source
     */
    releaseAvatarImageSource(source) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(source, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserapi_releaseAvatarImageSource(retptr, this.__wbg_ptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeChannelMember(input) {
        const ret = wasm.browserapi_removeChannelMember(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeContact(input) {
        const ret = wasm.browserapi_removeContact(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeConversationFromFolder(input) {
        const ret = wasm.browserapi_removeConversationFromFolder(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeGroupAddException(input) {
        const ret = wasm.browserapi_removeGroupAddException(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeGroupMemberTag(input) {
        const ret = wasm.browserapi_removeGroupMemberTag(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeGroupMember(input) {
        const ret = wasm.browserapi_removeGroupMember(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removePostReaction(input) {
        const ret = wasm.browserapi_removePostReaction(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removePresenceException(input) {
        const ret = wasm.browserapi_removePresenceException(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    removeProfileException(input) {
        const ret = wasm.browserapi_removeProfileException(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    resolveHandle(input) {
        const ret = wasm.browserapi_resolveHandle(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Resolves up to 200 handles and returns the WEB-compatible items array.
     * @param {any} handles
     * @returns {Promise<any>}
     */
    resolveHandles(handles) {
        const ret = wasm.browserapi_resolveHandles(this.__wbg_ptr, addHeapObject(handles));
        return takeObject(ret);
    }
    /**
     * Revokes all account sessions and returns the WEB-compatible count.
     * @returns {Promise<any>}
     */
    revokeAllSessions() {
        const ret = wasm.browserapi_revokeAllSessions(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    revokeDevice(input) {
        const ret = wasm.browserapi_revokeDevice(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    revokeInvite(input) {
        const ret = wasm.browserapi_revokeInvite(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    revokeSession(input) {
        const ret = wasm.browserapi_revokeSession(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    rotateBotToken(input) {
        const ret = wasm.browserapi_rotateBotToken(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    saveDiscoverProfile(input) {
        const ret = wasm.browserapi_saveDiscoverProfile(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    searchContacts(input) {
        const ret = wasm.browserapi_searchContacts(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Fetches global search and returns the WEB-compatible result array.
     * @param {any} input
     * @returns {Promise<any>}
     */
    searchGlobal(input) {
        const ret = wasm.browserapi_searchGlobal(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Pairwise-sends an attachment key to all devices of one recipient.
     * Attachment bytes remain in the browser; only the already-created key
     * and nonce metadata enter this encrypted envelope.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {string} recipient_account_id
     * @param {string} attachment_id
     * @param {string} key_hex
     * @param {string} base_nonce_hex
     * @param {string | null | undefined} conversation_id
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    sendAttachmentKeyWorkflow(push, account_id, recipient_account_id, attachment_id, key_hex, base_nonce_hex, conversation_id, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(recipient_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(attachment_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        const ptr3 = passStringToWasm0(key_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len3 = WASM_VECTOR_LEN;
        const ptr4 = passStringToWasm0(base_nonce_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len4 = WASM_VECTOR_LEN;
        var ptr5 = isLikeNone(conversation_id) ? 0 : passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len5 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_sendAttachmentKeyWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, ptr3, len3, ptr4, len4, ptr5, len5, addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    sendBotMessage(input) {
        const ret = wasm.browserapi_sendBotMessage(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Sends one group message. Sender-key distributions are pairwise encrypted
     * and precede the sender-key-encrypted group message in the upload batch;
     * this also makes repeated calls safe when the caller's membership list
     * changes between sends.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {string} conversation_id
     * @param {any} draft
     * @param {string} message_id
     * @param {number} created_at
     * @param {number | null | undefined} send_at
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    sendGroupMessageWorkflow(push, account_id, conversation_id, draft, message_id, created_at, send_at, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(message_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_sendGroupMessageWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(draft), ptr2, len2, created_at, !isLikeNone(send_at), isLikeNone(send_at) ? 0 : send_at, addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * Answers an own-device history request using the WEB history wire format.
     * The host supplies item records read from its IndexedDB; Rust validates
     * them, creates one stable transfer UUID and completion marker per
     * requested conversation, fragments/encrypts every item, persists the
     * Signal snapshot, then queues the envelopes. `queued` is not a receipt.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {number} target_device_number
     * @param {any} conversation_ids
     * @param {any} item_records
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    sendHistoryWorkflow(push, account_id, target_device_number, conversation_ids, item_records, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_sendHistoryWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, target_device_number, addHeapObject(conversation_ids), addHeapObject(item_records), addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * Sends an edit, delete, or reaction to all other conversation members and
     * best-effort syncs this account's other devices. `action` is one of
     * `{kind:'edit',newText}`, `{kind:'delete'}`, or
     * `{kind:'reaction',emoji:string|null}`.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {string} conversation_id
     * @param {string} target_message_id
     * @param {any} action
     * @param {number} timestamp
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    sendMessageActionWorkflow(push, account_id, conversation_id, target_message_id, action, timestamp, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(target_message_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_sendMessageActionWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, ptr1, len1, ptr2, len2, addHeapObject(action), timestamp, addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * Builds, encrypts, fans out, snapshots, and uploads one direct message.
     * `message_id` and `created_at` are supplied by the caller exactly once so
     * an offline retry can retain WEB's logical message identity and time.
     * The result contains `localMessage` for the host's IndexedDB write and
     * `signalSnapshot` for recovery. `queued` means the WebSocket accepted the
     * upload into its send queue; it is not a server receipt.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {string} conversation_id
     * @param {any} draft
     * @param {string} message_id
     * @param {number} created_at
     * @param {number | null | undefined} send_at
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    sendMessageWorkflow(push, account_id, conversation_id, draft, message_id, created_at, send_at, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(message_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_sendMessageWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(draft), ptr2, len2, created_at, !isLikeNone(send_at), isLikeNone(send_at) ? 0 : send_at, addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * Sends a Saved Messages copy to this account's other devices. The caller
     * may pass the saved conversation id already in its model; when omitted,
     * Rust resolves `/saved`. A single-device account succeeds with no upload.
     * @param {BrowserPushClient} push
     * @param {string} account_id
     * @param {string | null | undefined} conversation_id
     * @param {any} draft
     * @param {string} message_id
     * @param {number} created_at
     * @param {Function} persist_signal_snapshot
     * @returns {Promise<any>}
     */
    sendSavedMessageWorkflow(push, account_id, conversation_id, draft, message_id, created_at, persist_signal_snapshot) {
        _assertClass(push, BrowserPushClient);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(conversation_id) ? 0 : passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(message_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_sendSavedMessageWorkflow(this.__wbg_ptr, push.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(draft), ptr2, len2, created_at, addHeapObject(persist_signal_snapshot));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setAllowNudges(input) {
        const ret = wasm.browserapi_setAllowNudges(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setBotHandle(input) {
        const ret = wasm.browserapi_setBotHandle(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setChannelHandle(input) {
        const ret = wasm.browserapi_setChannelHandle(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setChannelMemberRole(input) {
        const ret = wasm.browserapi_setChannelMemberRole(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setChannelPublic(input) {
        const ret = wasm.browserapi_setChannelPublic(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setConversationNotificationLevel(input) {
        const ret = wasm.browserapi_setConversationNotificationLevel(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setDmPolicy(input) {
        const ret = wasm.browserapi_setDmPolicy(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setGroupAddPolicy(input) {
        const ret = wasm.browserapi_setGroupAddPolicy(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setGroupHandle(input) {
        const ret = wasm.browserapi_setGroupHandle(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setGroupMemberTag(input) {
        const ret = wasm.browserapi_setGroupMemberTag(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setInvisible(input) {
        const ret = wasm.browserapi_setInvisible(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setLinkedGroup(input) {
        const ret = wasm.browserapi_setLinkedGroup(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setMemberRole(input) {
        const ret = wasm.browserapi_setMemberRole(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Registers an optional zero-argument notification called after each
     * successful authenticated mutation. Callback failures do not turn an
     * already successful server mutation into an API failure.
     * @param {Function | null} [callback]
     */
    setMutationCallback(callback) {
        wasm.browserapi_setMutationCallback(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setProfileFields(input) {
        const ret = wasm.browserapi_setProfileFields(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setProfileHiddenFromSearch(input) {
        const ret = wasm.browserapi_setProfileHiddenFromSearch(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setProfileHidden(input) {
        const ret = wasm.browserapi_setProfileHidden(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Retries one 429 response when the server provides a valid
     * `Retry-After` value. Enabled by default.
     * @param {boolean} enabled
     */
    setRetryOnRateLimit(enabled) {
        wasm.browserapi_setRetryOnRateLimit(this.__wbg_ptr, enabled);
    }
    /**
     * Stores the current account session and device routing number.
     * Pass null/undefined for `deviceNumber` to omit `X-Device-Number`.
     * @param {string} session_token
     * @param {number | null} [device_number]
     */
    setSession(session_token, device_number) {
        const ptr0 = passStringToWasm0(session_token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.browserapi_setSession(this.__wbg_ptr, ptr0, len0, isLikeNone(device_number) ? Number.MAX_SAFE_INTEGER : (device_number) >>> 0);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setStatus(input) {
        const ret = wasm.browserapi_setStatus(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Changes the Fetch timeout used by all subsequent operations.
     * @param {number} timeout_ms
     */
    setTimeoutMs(timeout_ms) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browserapi_setTimeoutMs(retptr, this.__wbg_ptr, timeout_ms);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    setUsername(input) {
        const ret = wasm.browserapi_setUsername(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    stopPoll(input) {
        const ret = wasm.browserapi_stopPoll(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    subscribeChannel(input) {
        const ret = wasm.browserapi_subscribeChannel(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Registers the current browser subscription. The backend wire shape and
     * its 512-character user-agent bound are owned by the library.
     * @param {any} input
     * @returns {Promise<any>}
     */
    subscribePush(input) {
        const ret = wasm.browserapi_subscribePush(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    transferChannelOwnership(input) {
        const ret = wasm.browserapi_transferChannelOwnership(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    transferGroupOwnership(input) {
        const ret = wasm.browserapi_transferGroupOwnership(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unarchiveConversation(input) {
        const ret = wasm.browserapi_unarchiveConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unbanGroupMember(input) {
        const ret = wasm.browserapi_unbanGroupMember(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unblockAccount(input) {
        const ret = wasm.browserapi_unblockAccount(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unmuteConversation(input) {
        const ret = wasm.browserapi_unmuteConversation(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unpinChannelPost(input) {
        const ret = wasm.browserapi_unpinChannelPost(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unpinMessage(input) {
        const ret = wasm.browserapi_unpinMessage(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    unsubscribeChannel(input) {
        const ret = wasm.browserapi_unsubscribeChannel(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Removes the current device's server-side push association.
     * @param {string} endpoint
     * @returns {Promise<any>}
     */
    unsubscribePush(endpoint) {
        const ptr0 = passStringToWasm0(endpoint, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_unsubscribePush(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    updateFolder(input) {
        const ret = wasm.browserapi_updateFolder(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    updateGroup(input) {
        const ret = wasm.browserapi_updateGroup(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * Uploads an account WebP using the WEB upload-session and presigned PUT flow.
     * @param {Uint8Array} webp_bytes
     * @returns {Promise<any>}
     */
    uploadAvatar(webp_bytes) {
        const ret = wasm.browserapi_uploadAvatar(this.__wbg_ptr, addHeapObject(webp_bytes));
        return takeObject(ret);
    }
    /**
     * @param {string} channel_id
     * @param {Uint8Array} webp_bytes
     * @returns {Promise<any>}
     */
    uploadChannelAvatar(channel_id, webp_bytes) {
        const ptr0 = passStringToWasm0(channel_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_uploadChannelAvatar(this.__wbg_ptr, ptr0, len0, addHeapObject(webp_bytes));
        return takeObject(ret);
    }
    /**
     * @param {string} group_id
     * @param {Uint8Array} webp_bytes
     * @returns {Promise<any>}
     */
    uploadGroupAvatar(group_id, webp_bytes) {
        const ptr0 = passStringToWasm0(group_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserapi_uploadGroupAvatar(this.__wbg_ptr, ptr0, len0, addHeapObject(webp_bytes));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    uploadPrekeys(input) {
        const ret = wasm.browserapi_uploadPrekeys(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    verifyTotpEnrollment(input) {
        const ret = wasm.browserapi_verifyTotpEnrollment(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
    /**
     * @param {any} input
     * @returns {Promise<any>}
     */
    votePoll(input) {
        const ret = wasm.browserapi_votePoll(this.__wbg_ptr, addHeapObject(input));
        return takeObject(ret);
    }
}
if (Symbol.dispose) BrowserApi.prototype[Symbol.dispose] = BrowserApi.prototype.free;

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
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BrowserCallManagerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_browsercallmanager_free(ptr, 0);
    }
    /**
     * Accepts the active incoming offer, creates a local answer, and sends it.
     * ICE gathered before the answer is sent remains held and is released in order.
     * @returns {Promise<void>}
     */
    accept_call() {
        const ret = wasm.browsercallmanager_accept_call(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Returns the active call descriptor, or `null` when idle.
     * @returns {any}
     */
    active_call() {
        const ret = wasm.browsercallmanager_active_call(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * Clears the call state and closes any owned peer connection.
     */
    close() {
        wasm.browsercallmanager_close(this.__wbg_ptr);
    }
    /**
     * Declines the active incoming call and sends `reject` with reason `declined`.
     * @returns {boolean}
     */
    decline_call() {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browsercallmanager_decline_call(retptr, this.__wbg_ptr);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return r0 !== 0;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Applies a decrypted call payload received from an envelope delivery.
     *
     * The push/Signal layer should call this only for envelope types 10–14,
     * after pairwise decryption and JSON parsing. Returns `true` when the
     * payload was valid and handled or intentionally ignored as stale/duplicate.
     * @param {string} sender_account_id
     * @param {string | null | undefined} conversation_id
     * @param {any} payload
     * @returns {Promise<boolean>}
     */
    handle_signal(sender_account_id, conversation_id, payload) {
        const ptr0 = passStringToWasm0(sender_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(conversation_id) ? 0 : passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.browsercallmanager_handle_signal(this.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(payload));
        return takeObject(ret);
    }
    /**
     * Ends either half of the active call. An unanswered incoming call is rejected.
     * @returns {boolean}
     */
    hang_up() {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browsercallmanager_hang_up(retptr, this.__wbg_ptr);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return r0 !== 0;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Takes the browser RTC manager plus the REST and encrypted-signal adapters.
     *
     * `get_ice_servers()` returns the web API's `{ iceServers, ttlSeconds }`.
     * `send_signal(request)` encrypts the exact payload and uploads its single
     * envelope batch via the active push connection. Both callbacks must return
     * Promises. The send callback must map envelope types 10 through 14 to the
     * generated FriendsHub protobuf enum values.
     * @param {any} rtc_manager
     * @param {Function} get_ice_servers
     * @param {Function} send_signal
     */
    constructor(rtc_manager, get_ice_servers, send_signal) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browsercallmanager_new(retptr, addHeapObject(rtc_manager), addHeapObject(get_ice_servers), addHeapObject(send_signal));
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            this.__wbg_ptr = r0;
            BrowserCallManagerFinalization.register(this, this.__wbg_ptr, this);
            return this;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Installs the WEB-owned persistence check for calls already finished in
     * IndexedDB. Receives `call_id` and may return either a boolean or a
     * Promise<boolean>. A failed check is treated as a cache miss, matching
     * WEB's behavior when local settings cannot be read.
     * @param {Function | null} [callback]
     */
    set_finished_incoming_check(callback) {
        wasm.browsercallmanager_set_finished_incoming_check(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives the call descriptor after the browser RTC connection succeeds.
     * @param {Function | null} [callback]
     */
    set_on_call_connected(callback) {
        wasm.browsercallmanager_set_on_call_connected(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `(call_descriptor, status)` exactly once when the call finishes.
     * The status is one of `completed`, `missed`, `rejected`, `cancelled`, `failed`.
     * @param {Function | null} [callback]
     */
    set_on_call_ended(callback) {
        wasm.browsercallmanager_set_on_call_ended(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `(call_descriptor, error)` for a recoverable setup/send failure.
     * @param {Function | null} [callback]
     */
    set_on_call_failed(callback) {
        wasm.browsercallmanager_set_on_call_failed(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives the call descriptor and peer's optional reject reason.
     * @param {Function | null} [callback]
     */
    set_on_call_rejected(callback) {
        wasm.browsercallmanager_set_on_call_rejected(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers a separate callback for a newly received offer.
     * Receives the call descriptor, including `pending_offer_sdp`.
     * @param {Function | null} [callback]
     */
    set_on_incoming_call(callback) {
        wasm.browsercallmanager_set_on_incoming_call(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `(call_id, MediaStream)` after local capture or camera switching.
     * @param {Function | null} [callback]
     */
    set_on_local_stream(callback) {
        wasm.browsercallmanager_set_on_local_stream(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers a separate callback for a call started by this device.
     * Receives the call descriptor.
     * @param {Function | null} [callback]
     */
    set_on_outgoing_call(callback) {
        wasm.browsercallmanager_set_on_outgoing_call(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `(call_descriptor, previous_phase)` on each phase transition.
     * @param {Function | null} [callback]
     */
    set_on_phase_changed(callback) {
        wasm.browsercallmanager_set_on_phase_changed(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `(call_id, MediaStream)` as remote tracks arrive.
     * @param {Function | null} [callback]
     */
    set_on_remote_stream(callback) {
        wasm.browsercallmanager_set_on_remote_stream(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `call_id` when a remote video track arrives.
     * @param {Function | null} [callback]
     */
    set_on_remote_video(callback) {
        wasm.browsercallmanager_set_on_remote_video(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Receives `(call_id, kind, error)` when a queued signal cannot be sent.
     * @param {Function | null} [callback]
     */
    set_on_signal_failed(callback) {
        wasm.browsercallmanager_set_on_signal_failed(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Toggles local camera tracks for an active video call.
     * @param {boolean} enabled
     * @returns {boolean}
     */
    set_video_enabled(enabled) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browsercallmanager_set_video_enabled(retptr, this.__wbg_ptr, enabled);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return r0 !== 0;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Starts an outgoing call and returns its time-ordered UUIDv7 call id.
     *
     * The offer is sent before locally gathered ICE candidates are released.
     * Only one active call is allowed, matching the WEB call overlay.
     * @param {string} peer_account_id
     * @param {string | null | undefined} conversation_id
     * @param {boolean} with_video
     * @returns {Promise<string>}
     */
    start_call(peer_account_id, conversation_id, with_video) {
        const ptr0 = passStringToWasm0(peer_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        var ptr1 = isLikeNone(conversation_id) ? 0 : passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len1 = WASM_VECTOR_LEN;
        const ret = wasm.browsercallmanager_start_call(this.__wbg_ptr, ptr0, len0, ptr1, len1, with_video);
        return takeObject(ret);
    }
    /**
     * Switches to the next browser camera, preserving the active call.
     * @returns {Promise<boolean>}
     */
    switch_camera() {
        const ret = wasm.browsercallmanager_switch_camera(this.__wbg_ptr);
        return takeObject(ret);
    }
}
if (Symbol.dispose) BrowserCallManager.prototype[Symbol.dispose] = BrowserCallManager.prototype.free;

/**
 * Browser WebSocket client. Call `start(token, deviceNumber)` and install
 * event handlers with the individual `set_on_*` methods before connecting.
 */
export class BrowserPushClient {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BrowserPushClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_browserpushclient_free(ptr, 0);
    }
    /**
     * Acknowledges envelopes by UUID string. IDs are sent in batches of 128.
     * @param {any} envelope_ids
     * @returns {Promise<any>}
     */
    ack_envelopes(envelope_ids) {
        const ret = wasm.browserpushclient_ack_envelopes(this.__wbg_ptr, addHeapObject(envelope_ids));
        return takeObject(ret);
    }
    /**
     * Closes the connection and resolves after the browser reports close, or
     * after a two-second close deadline. Calling it repeatedly is safe.
     * @returns {Promise<any>}
     */
    close() {
        const ret = wasm.browserpushclient_close(this.__wbg_ptr);
        return takeObject(ret);
    }
    /**
     * True while the browser WebSocket has completed the ServerHello exchange.
     * @returns {boolean}
     */
    get isConnected() {
        const ret = wasm.browserpushclient_isConnected(this.__wbg_ptr);
        return ret !== 0;
    }
    /**
     * Creates a push client for an absolute `ws://`/`wss://` URL or a URL
     * relative to the current page. HTTP(S) URLs are converted to WS(S).
     * @param {string} url
     */
    constructor(url) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(url, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserpushclient_new(retptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            this.__wbg_ptr = r0;
            BrowserPushClientFinalization.register(this, this.__wbg_ptr, this);
            return this;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Requests history from another active device. `target_device_number`
     * must be a non-zero u32 and at most 200 conversation UUIDs may be given.
     * @param {number} target_device_number
     * @param {any} conversation_ids
     */
    request_history(target_device_number, conversation_ids) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browserpushclient_request_history(retptr, this.__wbg_ptr, target_device_number, addHeapObject(conversation_ids));
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Sends a nudge to the given account inside a conversation.
     * @param {string} conversation_id
     * @param {string} target_account_id
     */
    send_nudge(conversation_id, target_account_id) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            const ptr1 = passStringToWasm0(target_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            wasm.browserpushclient_send_nudge(retptr, this.__wbg_ptr, ptr0, len0, ptr1, len1);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Sends a typing indication for a conversation UUID.
     * @param {string} conversation_id
     */
    send_typing(conversation_id) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserpushclient_send_typing(retptr, this.__wbg_ptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_bot_callback_answered(callback) {
        wasm.browserpushclient_set_on_bot_callback_answered(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_bot_message(callback) {
        wasm.browserpushclient_set_on_bot_message(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_bot_message_deleted(callback) {
        wasm.browserpushclient_set_on_bot_message_deleted(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_bot_message_edited(callback) {
        wasm.browserpushclient_set_on_bot_message_edited(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_callback_error(callback) {
        wasm.browserpushclient_set_on_callback_error(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_channel_post(callback) {
        wasm.browserpushclient_set_on_channel_post(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_connected(callback) {
        wasm.browserpushclient_set_on_connected(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_conversation_expired(callback) {
        wasm.browserpushclient_set_on_conversation_expired(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_conversation_updated(callback) {
        wasm.browserpushclient_set_on_conversation_updated(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_delivery(callback) {
        wasm.browserpushclient_set_on_delivery(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_disconnected(callback) {
        wasm.browserpushclient_set_on_disconnected(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_fatal_error(callback) {
        wasm.browserpushclient_set_on_fatal_error(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_folders_updated(callback) {
        wasm.browserpushclient_set_on_folders_updated(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_hello(callback) {
        wasm.browserpushclient_set_on_hello(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_history_request_relay(callback) {
        wasm.browserpushclient_set_on_history_request_relay(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_nudge(callback) {
        wasm.browserpushclient_set_on_nudge(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_nudge_result(callback) {
        wasm.browserpushclient_set_on_nudge_result(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_poll_deleted(callback) {
        wasm.browserpushclient_set_on_poll_deleted(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_poll_updated(callback) {
        wasm.browserpushclient_set_on_poll_updated(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_pong(callback) {
        wasm.browserpushclient_set_on_pong(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_presence(callback) {
        wasm.browserpushclient_set_on_presence(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_protocol_error(callback) {
        wasm.browserpushclient_set_on_protocol_error(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_read_receipt(callback) {
        wasm.browserpushclient_set_on_read_receipt(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_receipt(callback) {
        wasm.browserpushclient_set_on_receipt(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_scheduled_cancelled(callback) {
        wasm.browserpushclient_set_on_scheduled_cancelled(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_scheduled_created(callback) {
        wasm.browserpushclient_set_on_scheduled_created(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_server_error(callback) {
        wasm.browserpushclient_set_on_server_error(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_stopped(callback) {
        wasm.browserpushclient_set_on_stopped(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_transport_error(callback) {
        wasm.browserpushclient_set_on_transport_error(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * @param {Function | null} [callback]
     */
    set_on_typing(callback) {
        wasm.browserpushclient_set_on_typing(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Opens the socket and resolves with the first ServerHello. Transient
     * initial connection failures are retried with the same backoff used for
     * reconnects after a successful ServerHello. Closing the client or a fatal
     * server error stops the retries and rejects this promise. An optional
     * AbortSignal can cancel a start while it is waiting for the first hello.
     * @param {string} session_token
     * @param {number} device_number
     * @param {AbortSignal | null} [signal]
     * @returns {Promise<any>}
     */
    start(session_token, device_number, signal) {
        const ptr0 = passStringToWasm0(session_token, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserpushclient_start(this.__wbg_ptr, ptr0, len0, device_number, isLikeNone(signal) ? 0 : addHeapObject(signal));
        return takeObject(ret);
    }
    /**
     * Resolves when every frame in the input batch has been handed to Fetch's
     * WebSocket send queue. Input must be an array of WEB camelCase Envelope
     * objects: UUID strings for ids, hex ciphertext, numeric timestamps, and
     * the remaining fields shown in the crate README.
     * @param {any} envelopes
     * @returns {Promise<any>}
     */
    upload_envelopes(envelopes) {
        const ret = wasm.browserpushclient_upload_envelopes(this.__wbg_ptr, addHeapObject(envelopes));
        return takeObject(ret);
    }
}
if (Symbol.dispose) BrowserPushClient.prototype[Symbol.dispose] = BrowserPushClient.prototype.free;

/**
 * Browser-side HTTP client. Rust owns the request policy and protobuf codec;
 * Fetch and browser-owned request bodies remain in the browser runtime.
 */
export class BrowserRestClient {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BrowserRestClientFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_browserrestclient_free(ptr, 0);
    }
    /**
     * @param {string} api_base
     */
    constructor(api_base) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(api_base, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserrestclient_new(retptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            this.__wbg_ptr = r0;
            BrowserRestClientFinalization.register(this, this.__wbg_ptr, this);
            return this;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Sends a JSON/protobuf/bodyless REST request.
     *
     * `path` accepts the full `/api/v1/...` routes used by the web client,
     * `/health`, bot JSON routes, or an absolute HTTP(S) URL for storage.
     * `response_type` is `"json"` (default) or `"bytes"`.
     * @param {string} method
     * @param {string} path
     * @param {any | null} [body]
     * @param {string | null} [bearer]
     * @param {AbortSignal | null} [signal]
     * @param {string | null} [response_type]
     * @returns {Promise<any>}
     */
    request(method, path, body, bearer, signal, response_type) {
        const ptr0 = passStringToWasm0(method, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(path, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(bearer) ? 0 : passStringToWasm0(bearer, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len2 = WASM_VECTOR_LEN;
        var ptr3 = isLikeNone(response_type) ? 0 : passStringToWasm0(response_type, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len3 = WASM_VECTOR_LEN;
        const ret = wasm.browserrestclient_request(this.__wbg_ptr, ptr0, len0, ptr1, len1, isLikeNone(body) ? 0 : addHeapObject(body), ptr2, len2, isLikeNone(signal) ? 0 : addHeapObject(signal), ptr3, len3);
        return takeObject(ret);
    }
    /**
     * Sends a raw browser `BodyInit` to a route registered as a raw upload.
     * Passing a Blob lets Fetch stream browser-owned file data without first
     * copying the entire file into Rust's linear memory.
     * @param {string} method
     * @param {string} path
     * @param {any} raw_body
     * @param {string | null} [content_type]
     * @param {string | null} [bearer]
     * @param {AbortSignal | null} [signal]
     * @param {string | null} [response_type]
     * @returns {Promise<any>}
     */
    request_raw(method, path, raw_body, content_type, bearer, signal, response_type) {
        const ptr0 = passStringToWasm0(method, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(path, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        var ptr2 = isLikeNone(content_type) ? 0 : passStringToWasm0(content_type, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len2 = WASM_VECTOR_LEN;
        var ptr3 = isLikeNone(bearer) ? 0 : passStringToWasm0(bearer, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len3 = WASM_VECTOR_LEN;
        var ptr4 = isLikeNone(response_type) ? 0 : passStringToWasm0(response_type, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        var len4 = WASM_VECTOR_LEN;
        const ret = wasm.browserrestclient_request_raw(this.__wbg_ptr, ptr0, len0, ptr1, len1, addHeapObject(raw_body), ptr2, len2, ptr3, len3, isLikeNone(signal) ? 0 : addHeapObject(signal), ptr4, len4);
        return takeObject(ret);
    }
    /**
     * Retries one HTTP 429 response when the server provides a valid
     * `Retry-After` value. Enabled by default.
     * @param {boolean} enabled
     */
    setRetryOnRateLimit(enabled) {
        wasm.browserrestclient_setRetryOnRateLimit(this.__wbg_ptr, enabled);
    }
    /**
     * Sets the session's `X-Device-Number`. Pass null/undefined to omit it,
     * which is required for endpoints such as login before device creation.
     * @param {number | null} [device_number]
     */
    set_device_number(device_number) {
        wasm.browserrestclient_set_device_number(this.__wbg_ptr, isLikeNone(device_number) ? Number.MAX_SAFE_INTEGER : (device_number) >>> 0);
    }
    /**
     * Sets Fetch's total deadline, including response body download.
     * @param {number} timeout_ms
     */
    set_timeout_ms(timeout_ms) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            wasm.browserrestclient_set_timeout_ms(retptr, this.__wbg_ptr, timeout_ms);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
}
if (Symbol.dispose) BrowserRestClient.prototype[Symbol.dispose] = BrowserRestClient.prototype.free;

/**
 * Owns browser peer connections and their media tracks.
 *
 * Keep one manager for the browser runtime. Calls are looked up by `call_id`,
 * so the application does not own peer-connection or track cleanup. The only
 * browser objects exposed to the application are stream references needed to
 * attach previews and remote audio/video to HTML media elements.
 */
export class BrowserRtcManager {
    __destroy_into_raw() {
        const ptr = this.__wbg_ptr;
        this.__wbg_ptr = 0;
        BrowserRtcManagerFinalization.unregister(this);
        return ptr;
    }
    free() {
        const ptr = this.__destroy_into_raw();
        wasm.__wbg_browserrtcmanager_free(ptr, 0);
    }
    /**
     * Applies the peer's answer and then applies queued remote ICE candidates.
     * @param {string} call_id
     * @param {string} remote_sdp
     * @returns {Promise<void>}
     */
    accept_answer(call_id, remote_sdp) {
        const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(remote_sdp, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.browserrtcmanager_accept_answer(this.__wbg_ptr, ptr0, len0, ptr1, len1);
        return takeObject(ret);
    }
    /**
     * Acquires media matching the incoming offer, installs the offer, drains
     * any queued ICE candidates, creates an answer, and returns its local SDP.
     * Video is acquired only when the remote SDP contains a video m-line.
     * @param {string} call_id
     * @param {any} ice_servers
     * @param {string} remote_sdp
     * @returns {Promise<string>}
     */
    accept_offer(call_id, ice_servers, remote_sdp) {
        const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(remote_sdp, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ret = wasm.browserrtcmanager_accept_offer(this.__wbg_ptr, ptr0, len0, addHeapObject(ice_servers), ptr1, len1);
        return takeObject(ret);
    }
    /**
     * Adds a remote ICE candidate. Candidates received before the call object
     * exists, or before its remote SDP is installed, are queued and drained in
     * arrival order after `accept_offer`/`accept_answer`.
     * @param {string} call_id
     * @param {any} candidate
     * @returns {Promise<void>}
     */
    add_remote_candidate(call_id, candidate) {
        const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserrtcmanager_add_remote_candidate(this.__wbg_ptr, ptr0, len0, addHeapObject(candidate));
        return takeObject(ret);
    }
    /**
     * Closes the peer connection, stops local and remote tracks, clears queued
     * candidates, and detaches the registered browser event closures. Their
     * Rust storage is released after any callback currently on the stack exits.
     * @param {string} call_id
     */
    close_call(call_id) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserrtcmanager_close_call(retptr, this.__wbg_ptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            if (r1) {
                throw takeObject(r0);
            }
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Acquires local audio and optional front-camera video, adds every track
     * before creating the offer, and returns the local SDP. Local ICE
     * candidates are emitted separately through `set_on_ice_candidate`.
     * @param {string} call_id
     * @param {any} ice_servers
     * @param {boolean} with_video
     * @returns {Promise<string>}
     */
    create_offer(call_id, ice_servers, with_video) {
        const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserrtcmanager_create_offer(this.__wbg_ptr, ptr0, len0, addHeapObject(ice_servers), with_video);
        return takeObject(ret);
    }
    /**
     * Returns the current local stream reference for a preview element.
     * @param {string} call_id
     * @returns {any}
     */
    local_stream(call_id) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserrtcmanager_local_stream(retptr, this.__wbg_ptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return takeObject(r0);
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    constructor() {
        const ret = wasm.browserrtcmanager_new();
        this.__wbg_ptr = ret;
        BrowserRtcManagerFinalization.register(this, this.__wbg_ptr, this);
        return this;
    }
    /**
     * Returns the current accumulated remote stream reference for a media
     * element. It is empty until the peer sends its first track.
     * @param {string} call_id
     * @returns {any}
     */
    remote_stream(call_id) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserrtcmanager_remote_stream(retptr, this.__wbg_ptr, ptr0, len0);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return takeObject(r0);
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Mutes or unmutes every local microphone track. Returns whether at least
     * one local audio track was present.
     * @param {string} call_id
     * @param {boolean} enabled
     * @returns {boolean}
     */
    set_audio_enabled(call_id, enabled) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserrtcmanager_set_audio_enabled(retptr, this.__wbg_ptr, ptr0, len0, enabled);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return r0 !== 0;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Registers the callback fired when the media connection reaches
     * `connectionState == "connected"`. It receives `call_id`.
     * @param {Function | null} [callback]
     */
    set_on_connected(callback) {
        wasm.browserrtcmanager_set_on_connected(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers the callback fired once when ICE or connection state fails.
     * It receives `(call_id, detail)`.
     * @param {Function | null} [callback]
     */
    set_on_failed(callback) {
        wasm.browserrtcmanager_set_on_failed(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers the callback for each locally gathered ICE candidate.
     * The candidate is the browser's `RTCIceCandidateInit` JSON object.
     * @param {Function | null} [callback]
     */
    set_on_ice_candidate(callback) {
        wasm.browserrtcmanager_set_on_ice_candidate(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers the callback for a newly acquired local `MediaStream`.
     * The callback receives `(call_id, stream)`.
     * @param {Function | null} [callback]
     */
    set_on_local_stream(callback) {
        wasm.browserrtcmanager_set_on_local_stream(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers the callback for the accumulated remote `MediaStream`.
     * The callback receives `(call_id, stream)`.
     * @param {Function | null} [callback]
     */
    set_on_remote_stream(callback) {
        wasm.browserrtcmanager_set_on_remote_stream(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Registers the callback fired when a remote video track arrives.
     * It receives `call_id`.
     * @param {Function | null} [callback]
     */
    set_on_remote_video(callback) {
        wasm.browserrtcmanager_set_on_remote_video(this.__wbg_ptr, isLikeNone(callback) ? 0 : addHeapObject(callback));
    }
    /**
     * Enables or disables every local camera track without stopping capture.
     * @param {string} call_id
     * @param {boolean} enabled
     * @returns {boolean}
     */
    set_video_enabled(call_id, enabled) {
        try {
            const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
            const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len0 = WASM_VECTOR_LEN;
            wasm.browserrtcmanager_set_video_enabled(retptr, this.__wbg_ptr, ptr0, len0, enabled);
            var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
            var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
            var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
            if (r2) {
                throw takeObject(r1);
            }
            return r0 !== 0;
        } finally {
            wasm.__wbindgen_add_to_stack_pointer(16);
        }
    }
    /**
     * Switches to the next enumerated camera, replaces the sender track without
     * renegotiation, updates the preview stream, and releases the previous
     * camera track. Returns `false` when there is no second usable camera.
     * @param {string} call_id
     * @returns {Promise<boolean>}
     */
    switch_camera(call_id) {
        const ptr0 = passStringToWasm0(call_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ret = wasm.browserrtcmanager_switch_camera(this.__wbg_ptr, ptr0, len0);
        return takeObject(ret);
    }
}
if (Symbol.dispose) BrowserRtcManager.prototype[Symbol.dispose] = BrowserRtcManager.prototype.free;

/**
 * Clears the identity-change journal after WEB has presented the warning.
 * @param {string} account_id
 */
export function clear_identity_changes(account_id) {
    const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    wasm.clear_identity_changes(ptr0, len0);
}

/**
 * Creates or reuses this device's sender-key distribution for a conversation.
 * @param {string} account_id
 * @param {number} local_device_number
 * @param {string} conversation_id
 * @returns {string}
 */
export function create_sender_key_distribution(account_id, local_device_number, conversation_id) {
    let deferred4_0;
    let deferred4_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        wasm.create_sender_key_distribution(retptr, ptr0, len0, local_device_number, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr3 = r0;
        var len3 = r1;
        if (r3) {
            ptr3 = 0; len3 = 0;
            throw takeObject(r2);
        }
        deferred4_0 = ptr3;
        deferred4_1 = len3;
        return getStringFromWasm0(ptr3, len3);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred4_0, deferred4_1, 1);
    }
}

/**
 * Decrypts a pairwise envelope and returns plaintext bytes encoded as hex.
 * @param {string} account_id
 * @param {string} sender_account_id
 * @param {number} sender_device_number
 * @param {number} local_device_number
 * @param {string} ciphertext_hex
 * @param {boolean} is_prekey_message
 * @returns {string}
 */
export function decrypt(account_id, sender_account_id, sender_device_number, local_device_number, ciphertext_hex, is_prekey_message) {
    let deferred5_0;
    let deferred5_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(sender_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(ciphertext_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        wasm.decrypt(retptr, ptr0, len0, ptr1, len1, sender_device_number, local_device_number, ptr2, len2, is_prekey_message);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr4 = r0;
        var len4 = r1;
        if (r3) {
            ptr4 = 0; len4 = 0;
            throw takeObject(r2);
        }
        deferred5_0 = ptr4;
        deferred5_1 = len4;
        return getStringFromWasm0(ptr4, len4);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred5_0, deferred5_1, 1);
    }
}

/**
 * Encrypts bytes (encoded as hex) for one peer device. The result JSON matches
 * `src/wasm/types.ts` after the existing facade maps snake_case to camelCase.
 * @param {string} account_id
 * @param {string} peer_account_id
 * @param {number} peer_device_number
 * @param {number} local_device_number
 * @param {string} plaintext_hex
 * @returns {string}
 */
export function encrypt(account_id, peer_account_id, peer_device_number, local_device_number, plaintext_hex) {
    let deferred5_0;
    let deferred5_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(peer_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(plaintext_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        wasm.encrypt(retptr, ptr0, len0, ptr1, len1, peer_device_number, local_device_number, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr4 = r0;
        var len4 = r1;
        if (r3) {
            ptr4 = 0; len4 = 0;
            throw takeObject(r2);
        }
        deferred5_0 = ptr4;
        deferred5_1 = len4;
        return getStringFromWasm0(ptr4, len4);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred5_0, deferred5_1, 1);
    }
}

/**
 * Establishes an outbound Signal session using the WEB prekey bundle response.
 * @param {string} account_id
 * @param {string} peer_account_id
 * @param {number} peer_device_number
 * @param {number} local_device_number
 * @param {string} bundle_json
 */
export function establish_session(account_id, peer_account_id, peer_device_number, local_device_number, bundle_json) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(peer_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(bundle_json, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        wasm.establish_session(retptr, ptr0, len0, ptr1, len1, peer_device_number, local_device_number, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        if (r1) {
            throw takeObject(r0);
        }
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Generates the attachment key and base nonce as JSON, preserving the
 * existing WEB bridge shape `{ key_hex, base_nonce_hex }`.
 * @returns {string}
 */
export function generate_attachment_key() {
    let deferred2_0;
    let deferred2_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        wasm.generate_attachment_key(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr1 = r0;
        var len1 = r1;
        if (r3) {
            ptr1 = 0; len1 = 0;
            throw takeObject(r2);
        }
        deferred2_0 = ptr1;
        deferred2_1 = len1;
        return getStringFromWasm0(ptr1, len1);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred2_0, deferred2_1, 1);
    }
}

/**
 * Generates and stores the local identity, returning libsignal's serialized
 * keypair as hex. Use `local_identity_public` for the public value to register.
 * @param {string} account_id
 * @param {number} registration_id
 * @returns {string}
 */
export function generate_identity(account_id, registration_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.generate_identity(retptr, ptr0, len0, registration_id);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr2 = r0;
        var len2 = r1;
        if (r3) {
            ptr2 = 0; len2 = 0;
            throw takeObject(r2);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Generates an EC and Kyber one-time prekey pool, a signed EC prekey, and the
 * Kyber last-resort prekey. The JSON response is accepted by WEB's existing
 * prekey upload adapter.
 * @param {string} account_id
 * @param {number} count
 * @returns {string}
 */
export function generate_prekeys(account_id, count) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.generate_prekeys(retptr, ptr0, len0, count);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr2 = r0;
        var len2 = r1;
        if (r3) {
            ptr2 = 0; len2 = 0;
            throw takeObject(r2);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Decrypts a group message using the sender key received earlier.
 * @param {string} account_id
 * @param {string} sender_account_id
 * @param {number} sender_device_number
 * @param {string} ciphertext_hex
 * @returns {string}
 */
export function group_decrypt(account_id, sender_account_id, sender_device_number, ciphertext_hex) {
    let deferred5_0;
    let deferred5_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(sender_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(ciphertext_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        wasm.group_decrypt(retptr, ptr0, len0, ptr1, len1, sender_device_number, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr4 = r0;
        var len4 = r1;
        if (r3) {
            ptr4 = 0; len4 = 0;
            throw takeObject(r2);
        }
        deferred5_0 = ptr4;
        deferred5_1 = len4;
        return getStringFromWasm0(ptr4, len4);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred5_0, deferred5_1, 1);
    }
}

/**
 * Encrypts a group payload under the sender key previously distributed for
 * this conversation.
 * @param {string} account_id
 * @param {number} local_device_number
 * @param {string} conversation_id
 * @param {string} plaintext_hex
 * @returns {string}
 */
export function group_encrypt(account_id, local_device_number, conversation_id, plaintext_hex) {
    let deferred5_0;
    let deferred5_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(conversation_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(plaintext_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        wasm.group_encrypt(retptr, ptr0, len0, local_device_number, ptr1, len1, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr4 = r0;
        var len4 = r1;
        if (r3) {
            ptr4 = 0; len4 = 0;
            throw takeObject(r2);
        }
        deferred5_0 = ptr4;
        deferred5_1 = len4;
        return getStringFromWasm0(ptr4, len4);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred5_0, deferred5_1, 1);
    }
}

/**
 * Returns whether the account store has an outbound Signal session record for
 * one peer device. The browser API uses this only to decide whether the
 * server's single-use prekey bundle must be fetched before encryption.
 * @param {string} account_id
 * @param {string} peer_account_id
 * @param {number} peer_device_number
 * @returns {boolean}
 */
export function has_session(account_id, peer_account_id, peer_device_number) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(peer_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        wasm.has_session(retptr, ptr0, len0, ptr1, len1, peer_device_number);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        if (r2) {
            throw takeObject(r1);
        }
        return r0 !== 0;
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Returns identity-key changes awaiting user acknowledgement.
 * @param {string} account_id
 * @returns {string}
 */
export function identity_changes(account_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.identity_changes(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr2 = r0;
        var len2 = r1;
        if (r3) {
            ptr2 = 0; len2 = 0;
            throw takeObject(r2);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Loads an identity previously returned by `generate_identity` or included
 * in a snapshot. The serialized representation is validated by libsignal.
 * @param {string} account_id
 * @param {string} identity_hex
 * @param {number} registration_id
 */
export function load_identity(account_id, identity_hex, registration_id) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(identity_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        wasm.load_identity(retptr, ptr0, len0, ptr1, len1, registration_id);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        if (r1) {
            throw takeObject(r0);
        }
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Returns the registered public identity key as hex.
 * @param {string} account_id
 * @returns {string}
 */
export function local_identity_public(account_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.local_identity_public(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr2 = r0;
        var len2 = r1;
        if (r3) {
            ptr2 = 0; len2 = 0;
            throw takeObject(r2);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Opens and authenticates one stored file chunk.
 * @param {string} key_hex
 * @param {string} base_nonce_hex
 * @param {bigint} chunk_index
 * @param {Uint8Array} sealed
 * @returns {Uint8Array}
 */
export function open_chunk(key_hex, base_nonce_hex, chunk_index, sealed) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(key_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(base_nonce_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passArray8ToWasm0(sealed, wasm.__wbindgen_export);
        const len2 = WASM_VECTOR_LEN;
        wasm.open_chunk(retptr, ptr0, len0, ptr1, len1, chunk_index, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        if (r3) {
            throw takeObject(r2);
        }
        var v4 = getArrayU8FromWasm0(r0, r1).slice();
        wasm.__wbindgen_export4(r0, r1 * 1, 1);
        return v4;
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Returns `pong`; also useful to check that the binding was instantiated.
 * @returns {string}
 */
export function ping() {
    let deferred1_0;
    let deferred1_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        wasm.ping(retptr);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        deferred1_0 = r0;
        deferred1_1 = r1;
        return getStringFromWasm0(r0, r1);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred1_0, deferred1_1, 1);
    }
}

/**
 * Returns locally-held prekey counts using the WEB facade's response fields.
 * @param {string} account_id
 * @returns {string}
 */
export function prekey_counts(account_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.prekey_counts(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr2 = r0;
        var len2 = r1;
        if (r3) {
            ptr2 = 0; len2 = 0;
            throw takeObject(r2);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Processes a pairwise-decrypted sender-key distribution envelope.
 * @param {string} account_id
 * @param {string} sender_account_id
 * @param {number} sender_device_number
 * @param {string} distribution_hex
 */
export function process_sender_key_distribution(account_id, sender_account_id, sender_device_number, distribution_hex) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(sender_account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passStringToWasm0(distribution_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len2 = WASM_VECTOR_LEN;
        wasm.process_sender_key_distribution(retptr, ptr0, len0, ptr1, len1, sender_device_number, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        if (r1) {
            throw takeObject(r0);
        }
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Drops and frees all state held for one account.
 * @param {string} account_id
 */
export function reset(account_id) {
    const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
    const len0 = WASM_VECTOR_LEN;
    wasm.reset(ptr0, len0);
}

/**
 * Restores an opaque snapshot produced by this API or the existing WEB WASM.
 * @param {string} account_id
 * @param {string} snapshot_json
 */
export function restore(account_id, snapshot_json) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(snapshot_json, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        wasm.restore(retptr, ptr0, len0, ptr1, len1);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        if (r1) {
            throw takeObject(r0);
        }
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Seals one file chunk with the shared core ChaCha20-Poly1305 implementation.
 * @param {string} key_hex
 * @param {string} base_nonce_hex
 * @param {bigint} chunk_index
 * @param {Uint8Array} plaintext
 * @returns {Uint8Array}
 */
export function seal_chunk(key_hex, base_nonce_hex, chunk_index, plaintext) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(key_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        const ptr1 = passStringToWasm0(base_nonce_hex, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len1 = WASM_VECTOR_LEN;
        const ptr2 = passArray8ToWasm0(plaintext, wasm.__wbindgen_export);
        const len2 = WASM_VECTOR_LEN;
        wasm.seal_chunk(retptr, ptr0, len0, ptr1, len1, chunk_index, ptr2, len2);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        if (r3) {
            throw takeObject(r2);
        }
        var v4 = getArrayU8FromWasm0(r0, r1).slice();
        wasm.__wbindgen_export4(r0, r1 * 1, 1);
        return v4;
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}

/**
 * Serializes the account state in the snapshot schema already stored by WEB.
 * @param {string} account_id
 * @returns {string}
 */
export function snapshot(account_id) {
    let deferred3_0;
    let deferred3_1;
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        const ptr0 = passStringToWasm0(account_id, wasm.__wbindgen_export, wasm.__wbindgen_export2);
        const len0 = WASM_VECTOR_LEN;
        wasm.snapshot(retptr, ptr0, len0);
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        var r2 = getDataViewMemory0().getInt32(retptr + 4 * 2, true);
        var r3 = getDataViewMemory0().getInt32(retptr + 4 * 3, true);
        var ptr2 = r0;
        var len2 = r1;
        if (r3) {
            ptr2 = 0; len2 = 0;
            throw takeObject(r2);
        }
        deferred3_0 = ptr2;
        deferred3_1 = len2;
        return getStringFromWasm0(ptr2, len2);
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
        wasm.__wbindgen_export4(deferred3_0, deferred3_1, 1);
    }
}

/**
 * Keeps the legacy generated WASM package's startup export and panic diagnostics.
 */
export function start() {
    wasm.start();
}
function __wbg_get_imports() {
    const import0 = {
        __proto__: null,
        __wbg___wbindgen_boolean_get_5b446f51afd21013: function(arg0) {
            const v = getObject(arg0);
            const ret = typeof(v) === 'boolean' ? v : undefined;
            return isLikeNone(ret) ? 0xFFFFFF : ret ? 1 : 0;
        },
        __wbg___wbindgen_debug_string_4687d8d8c2017d52: function(arg0, arg1) {
            const ret = debugString(getObject(arg1));
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(arg0) {
            const ret = typeof(getObject(arg0)) === 'function';
            return ret;
        },
        __wbg___wbindgen_is_null_e343b7d08827ba72: function(arg0) {
            const ret = getObject(arg0) === null;
            return ret;
        },
        __wbg___wbindgen_is_object_3c45d4f2dde4e749: function(arg0) {
            const val = getObject(arg0);
            const ret = typeof(val) === 'object' && val !== null;
            return ret;
        },
        __wbg___wbindgen_is_undefined_8865fb403f8fe9d8: function(arg0) {
            const ret = getObject(arg0) === undefined;
            return ret;
        },
        __wbg___wbindgen_number_get_2e0e7dee9f701a71: function(arg0, arg1) {
            const obj = getObject(arg1);
            const ret = typeof(obj) === 'number' ? obj : undefined;
            getDataViewMemory0().setFloat64(arg0 + 8 * 1, isLikeNone(ret) ? 0 : ret, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, !isLikeNone(ret), true);
        },
        __wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(arg0, arg1) {
            const obj = getObject(arg1);
            const ret = typeof(obj) === 'string' ? obj : undefined;
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg___wbindgen_throw_41e9ee4f547fc59a: function(arg0, arg1) {
            throw new Error(getStringFromWasm0(arg0, arg1));
        },
        __wbg__wbg_cb_unref_dcc1a90847f04c41: function(arg0) {
            getObject(arg0)._wbg_cb_unref();
        },
        __wbg_abort_f78b99d80248bacb: function(arg0) {
            getObject(arg0).abort();
        },
        __wbg_aborted_5b2b5f06b5e59fde: function(arg0) {
            const ret = getObject(arg0).aborted;
            return ret;
        },
        __wbg_addEventListener_4d0db17c671ea324: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            getObject(arg0).addEventListener(getStringFromWasm0(arg1, arg2), getObject(arg3));
        }, arguments); },
        __wbg_apply_a910804df6e1e433: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = getObject(arg0).apply(getObject(arg1), getObject(arg2));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_arrayBuffer_f07be74819944ea2: function() { return handleError(function (arg0) {
            const ret = getObject(arg0).arrayBuffer();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_bufferedAmount_64b8a4229f549d4b: function(arg0) {
            const ret = getObject(arg0).bufferedAmount;
            return ret;
        },
        __wbg_call_1875a20c43a36133: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = getObject(arg0).call(getObject(arg1), getObject(arg2), getObject(arg3));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_call_187d372bd5fdd4aa: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = getObject(arg0).call(getObject(arg1), getObject(arg2));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_call_6137034ef55c9d0f: function() { return handleError(function (arg0, arg1) {
            const ret = getObject(arg0).call(getObject(arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_call_939a2607c4484b0b: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            const ret = getObject(arg0).call(getObject(arg1), getObject(arg2), getObject(arg3), getObject(arg4));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_clearInterval_f1a050672da2658c: function(arg0, arg1) {
            getObject(arg0).clearInterval(arg1);
        },
        __wbg_clearTimeout_c7bc4c3c7a7774af: function(arg0, arg1) {
            getObject(arg0).clearTimeout(arg1);
        },
        __wbg_close_d3ed56b5763be5ae: function() { return handleError(function (arg0) {
            getObject(arg0).close();
        }, arguments); },
        __wbg_code_4cb6dbcfceec1eac: function(arg0) {
            const ret = getObject(arg0).code;
            return ret;
        },
        __wbg_construct_2cc135b78387ed16: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.construct(getObject(arg0), getObject(arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_createObjectURL_2f3b38279fe61801: function() { return handleError(function (arg0, arg1) {
            const ret = URL.createObjectURL(getObject(arg1));
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_data_522f7abc70721269: function(arg0) {
            const ret = getObject(arg0).data;
            return addHeapObject(ret);
        },
        __wbg_error_757e9472f8410341: function(arg0, arg1) {
            let deferred0_0;
            let deferred0_1;
            try {
                deferred0_0 = arg0;
                deferred0_1 = arg1;
                console.error(getStringFromWasm0(arg0, arg1));
            } finally {
                wasm.__wbindgen_export4(deferred0_0, deferred0_1, 1);
            }
        },
        __wbg_fetch_6835957cc060fb0e: function(arg0, arg1) {
            const ret = getObject(arg0).fetch(getObject(arg1));
            return addHeapObject(ret);
        },
        __wbg_from_296ca31f8d0f1c52: function(arg0) {
            const ret = Array.from(getObject(arg0));
            return addHeapObject(ret);
        },
        __wbg_getRandomValues_436a51d0629d84e1: function() { return handleError(function (arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
        }, arguments); },
        __wbg_getRandomValues_a608c4436c19407a: function() { return handleError(function (arg0, arg1) {
            globalThis.crypto.getRandomValues(getArrayU8FromWasm0(arg0, arg1));
        }, arguments); },
        __wbg_get_31af05bd4842a84f: function() { return handleError(function (arg0, arg1) {
            const ret = Reflect.get(getObject(arg0), getObject(arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_get_6c896e0571ddae51: function(arg0, arg1) {
            const ret = getObject(arg0)[arg1 >>> 0];
            return addHeapObject(ret);
        },
        __wbg_get_f75619e20cb68514: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            const ret = getObject(arg1).get(getStringFromWasm0(arg2, arg3));
            var ptr1 = isLikeNone(ret) ? 0 : passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            var len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_get_unchecked_288889d017702237: function(arg0, arg1) {
            const ret = getObject(arg0)[arg1 >>> 0];
            return addHeapObject(ret);
        },
        __wbg_headers_eba93595f8944c2f: function(arg0) {
            const ret = getObject(arg0).headers;
            return addHeapObject(ret);
        },
        __wbg_href_abc902beb29d526e: function() { return handleError(function (arg0, arg1) {
            const ret = getObject(arg1).href;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_instanceof_AbortSignal_9e9027d7779780f0: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof AbortSignal;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof ArrayBuffer;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Blob_7c6191a4cd5834d3: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Blob;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Promise_e1dc6893aa1ece28: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Promise;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Response_b8758567269c30b2: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Response;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Uint8Array_828cef2aaacafc31: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Uint8Array;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_instanceof_Window_82d71df4eddf88bc: function(arg0) {
            let result;
            try {
                result = getObject(arg0) instanceof Window;
            } catch (_) {
                result = false;
            }
            const ret = result;
            return ret;
        },
        __wbg_isArray_e15a2ff68ffdbef2: function(arg0) {
            const ret = Array.isArray(getObject(arg0));
            return ret;
        },
        __wbg_length_7f3c00c40364105e: function(arg0) {
            const ret = getObject(arg0).length;
            return ret;
        },
        __wbg_length_d4bdea10311bd9cf: function(arg0) {
            const ret = getObject(arg0).length;
            return ret;
        },
        __wbg_location_9c46e8ada95d3174: function(arg0) {
            const ret = getObject(arg0).location;
            return addHeapObject(ret);
        },
        __wbg_new_1dbf7428bba60a42: function(arg0) {
            const ret = new Uint8Array(getObject(arg0));
            return addHeapObject(ret);
        },
        __wbg_new_227d7c05414eb861: function() {
            const ret = new Error();
            return addHeapObject(ret);
        },
        __wbg_new_2e41357094e99294: function() { return handleError(function () {
            const ret = new AbortController();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_343a093a3c2ffb4e: function(arg0, arg1) {
            const ret = new Error(getStringFromWasm0(arg0, arg1));
            return addHeapObject(ret);
        },
        __wbg_new_4059fb0406225e04: function() { return handleError(function (arg0, arg1) {
            const ret = new WebSocket(getStringFromWasm0(arg0, arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_5502aad30c185fc8: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return __wasm_bindgen_func_elem_3152(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return addHeapObject(ret);
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_617a8cdb8bb1130e: function() {
            const ret = new Object();
            return addHeapObject(ret);
        },
        __wbg_new_83ca405eae412a62: function() { return handleError(function () {
            const ret = new Headers();
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_ee2291f50781bf1d: function() {
            const ret = new Array();
            return addHeapObject(ret);
        },
        __wbg_new_from_slice_9a868026ffa4208a: function(arg0, arg1) {
            const ret = new Uint8Array(getArrayU8FromWasm0(arg0, arg1));
            return addHeapObject(ret);
        },
        __wbg_new_typed_b01cb72a8af741a3: function(arg0, arg1) {
            try {
                var state0 = {a: arg0, b: arg1};
                var cb0 = (arg0, arg1) => {
                    const a = state0.a;
                    state0.a = 0;
                    try {
                        return __wasm_bindgen_func_elem_3152(a, state0.b, arg0, arg1);
                    } finally {
                        state0.a = a;
                    }
                };
                const ret = new Promise(cb0);
                return addHeapObject(ret);
            } finally {
                state0.a = 0;
            }
        },
        __wbg_new_with_str_and_init_4618dee4e950224f: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = new Request(getStringFromWasm0(arg0, arg1), getObject(arg2));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_new_with_u8_array_sequence_and_options_fccc08fe93f4b8fd: function() { return handleError(function (arg0, arg1) {
            const ret = new Blob(getObject(arg0), getObject(arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_now_aa4ccb83129e9e55: function() {
            const ret = Date.now();
            return ret;
        },
        __wbg_origin_96d72883773c6d82: function() { return handleError(function (arg0, arg1) {
            const ret = getObject(arg1).origin;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        }, arguments); },
        __wbg_parse_0fc53dead14b3b42: function() { return handleError(function (arg0, arg1) {
            const ret = JSON.parse(getStringFromWasm0(arg0, arg1));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_parse_283556a0ae602db7: function(arg0, arg1) {
            const ret = Date.parse(getStringFromWasm0(arg0, arg1));
            return ret;
        },
        __wbg_prototypesetcall_bc27214492979395: function(arg0, arg1, arg2) {
            Uint8Array.prototype.set.call(getArrayU8FromWasm0(arg0, arg1), getObject(arg2));
        },
        __wbg_push_2baf45db356cf468: function(arg0, arg1) {
            const ret = getObject(arg0).push(getObject(arg1));
            return ret;
        },
        __wbg_queueMicrotask_9833f9a49df95a49: function(arg0) {
            const ret = getObject(arg0).queueMicrotask;
            return addHeapObject(ret);
        },
        __wbg_queueMicrotask_a72f977e97f23c5f: function(arg0) {
            queueMicrotask(getObject(arg0));
        },
        __wbg_readyState_d8514376867e415b: function(arg0) {
            const ret = getObject(arg0).readyState;
            return ret;
        },
        __wbg_reason_832acaf5f4083b7b: function(arg0, arg1) {
            const ret = getObject(arg1).reason;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_removeEventListener_6e68185345978771: function() { return handleError(function (arg0, arg1, arg2, arg3) {
            getObject(arg0).removeEventListener(getStringFromWasm0(arg1, arg2), getObject(arg3));
        }, arguments); },
        __wbg_resolve_0076e10020304ede: function(arg0) {
            const ret = Promise.resolve(getObject(arg0));
            return addHeapObject(ret);
        },
        __wbg_revokeObjectURL_479ff72c2d109d80: function() { return handleError(function (arg0, arg1) {
            URL.revokeObjectURL(getStringFromWasm0(arg0, arg1));
        }, arguments); },
        __wbg_send_c1dad0ec2e52defb: function() { return handleError(function (arg0, arg1, arg2) {
            getObject(arg0).send(getArrayU8FromWasm0(arg1, arg2));
        }, arguments); },
        __wbg_setInterval_aa4e3d3f590ce835: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = getObject(arg0).setInterval(getObject(arg1), arg2);
            return ret;
        }, arguments); },
        __wbg_setTimeout_db7bbc18a17e152a: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = getObject(arg0).setTimeout(getObject(arg1), arg2);
            return ret;
        }, arguments); },
        __wbg_set_145a351398b48c65: function() { return handleError(function (arg0, arg1, arg2) {
            const ret = Reflect.set(getObject(arg0), getObject(arg1), getObject(arg2));
            return ret;
        }, arguments); },
        __wbg_set_af5932e3f78b5648: function() { return handleError(function (arg0, arg1, arg2, arg3, arg4) {
            getObject(arg0).set(getStringFromWasm0(arg1, arg2), getStringFromWasm0(arg3, arg4));
        }, arguments); },
        __wbg_set_binaryType_21835bf0df8f70aa: function(arg0, arg1) {
            getObject(arg0).binaryType = __wbindgen_enum_BinaryType[arg1];
        },
        __wbg_set_body_1fb0f1008bfc7df6: function(arg0, arg1) {
            getObject(arg0).body = getObject(arg1);
        },
        __wbg_set_cache_7507c4cc5938ccc7: function(arg0, arg1) {
            getObject(arg0).cache = __wbindgen_enum_RequestCache[arg1];
        },
        __wbg_set_headers_headers_aa1e6c0a0f655d3c: function(arg0, arg1) {
            getObject(arg0).headers = getObject(arg1);
        },
        __wbg_set_method_dcb32343247ec427: function(arg0, arg1, arg2) {
            getObject(arg0).method = getStringFromWasm0(arg1, arg2);
        },
        __wbg_set_onclose_a84370531f3d2948: function(arg0, arg1) {
            getObject(arg0).onclose = getObject(arg1);
        },
        __wbg_set_onerror_94ee307653399172: function(arg0, arg1) {
            getObject(arg0).onerror = getObject(arg1);
        },
        __wbg_set_onmessage_cb6f77d2d8e0402a: function(arg0, arg1) {
            getObject(arg0).onmessage = getObject(arg1);
        },
        __wbg_set_onopen_c914147e8a2db4b0: function(arg0, arg1) {
            getObject(arg0).onopen = getObject(arg1);
        },
        __wbg_set_signal_2dbd377604627f26: function(arg0, arg1) {
            getObject(arg0).signal = getObject(arg1);
        },
        __wbg_set_type_dcf75b2afa60c694: function(arg0, arg1, arg2) {
            getObject(arg0).type = getStringFromWasm0(arg1, arg2);
        },
        __wbg_signal_e5a49a2d9c65b7f6: function(arg0) {
            const ret = getObject(arg0).signal;
            return addHeapObject(ret);
        },
        __wbg_stack_3b0d974bbf31e44f: function(arg0, arg1) {
            const ret = getObject(arg1).stack;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_static_accessor_GLOBAL_266715b9d96ba635: function() {
            const ret = typeof global === 'undefined' ? null : global;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179: function() {
            const ret = typeof globalThis === 'undefined' ? null : globalThis;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_static_accessor_SELF_0b583911f537483a: function() {
            const ret = typeof self === 'undefined' ? null : self;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_static_accessor_WINDOW_d7f903d1508cbdc4: function() {
            const ret = typeof window === 'undefined' ? null : window;
            return isLikeNone(ret) ? 0 : addHeapObject(ret);
        },
        __wbg_statusText_bceed558320dd590: function(arg0, arg1) {
            const ret = getObject(arg1).statusText;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbg_status_ce0a98d3c57125f3: function(arg0) {
            const ret = getObject(arg0).status;
            return ret;
        },
        __wbg_stringify_52ff602c1cc4fbb6: function() { return handleError(function (arg0) {
            const ret = JSON.stringify(getObject(arg0));
            return addHeapObject(ret);
        }, arguments); },
        __wbg_then_c949d5a25a4e78f8: function(arg0, arg1, arg2) {
            const ret = getObject(arg0).then(getObject(arg1), getObject(arg2));
            return addHeapObject(ret);
        },
        __wbg_then_e71170d78fcf8954: function(arg0, arg1) {
            const ret = getObject(arg0).then(getObject(arg1));
            return addHeapObject(ret);
        },
        __wbg_type_85d2ff75f5f5adb0: function(arg0, arg1) {
            const ret = getObject(arg1).type;
            const ptr1 = passStringToWasm0(ret, wasm.__wbindgen_export, wasm.__wbindgen_export2);
            const len1 = WASM_VECTOR_LEN;
            getDataViewMemory0().setInt32(arg0 + 4 * 1, len1, true);
            getDataViewMemory0().setInt32(arg0 + 4 * 0, ptr1, true);
        },
        __wbindgen_generic_0000000000000001: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref, Externref], shim_idx: 38, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_638);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000002: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 1030, ret: Result(Unit), inner_ret: Some(Result(Unit)) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_3138);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000003: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [Externref], shim_idx: 41, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_640);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000004: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("CloseEvent")], shim_idx: 41, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_640_323);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000005: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("Event")], shim_idx: 41, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_640_324);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000006: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [NamedExternref("MessageEvent")], shim_idx: 41, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_640_325);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000007: function(arg0, arg1) {
            // Cast intrinsic for `Closure(Closure { owned: true, function: Function { arguments: [], shim_idx: 36, ret: Unit, inner_ret: Some(Unit) }, mutable: true }) -> Externref`.
            const ret = makeMutClosure(arg0, arg1, __wasm_bindgen_func_elem_644);
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000008: function(arg0) {
            // Cast intrinsic for `F64 -> Externref`.
            const ret = arg0;
            return addHeapObject(ret);
        },
        __wbindgen_generic_0000000000000009: function(arg0, arg1) {
            // Cast intrinsic for `Ref(String) -> Externref`.
            const ret = getStringFromWasm0(arg0, arg1);
            return addHeapObject(ret);
        },
        __wbindgen_object_clone_ref: function(arg0) {
            const ret = getObject(arg0);
            return addHeapObject(ret);
        },
        __wbindgen_object_drop_ref: function(arg0) {
            takeObject(arg0);
        },
    };
    return {
        __proto__: null,
        "./friendshub_core_wasm_bg.js": import0,
    };
}

function __wasm_bindgen_func_elem_644(arg0, arg1) {
    wasm.__wasm_bindgen_func_elem_644(arg0, arg1);
}

function __wasm_bindgen_func_elem_640(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_640(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_640_323(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_640_323(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_640_324(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_640_324(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_640_325(arg0, arg1, arg2) {
    wasm.__wasm_bindgen_func_elem_640_325(arg0, arg1, addHeapObject(arg2));
}

function __wasm_bindgen_func_elem_3152(arg0, arg1, arg2, arg3) {
    wasm.__wasm_bindgen_func_elem_3152(arg0, arg1, addHeapObject(arg2), addHeapObject(arg3));
}

function __wasm_bindgen_func_elem_638(arg0, arg1, arg2, arg3) {
    wasm.__wasm_bindgen_func_elem_638(arg0, arg1, addHeapObject(arg2), addHeapObject(arg3));
}

function __wasm_bindgen_func_elem_3138(arg0, arg1, arg2) {
    try {
        const retptr = wasm.__wbindgen_add_to_stack_pointer(-16);
        wasm.__wasm_bindgen_func_elem_3138(retptr, arg0, arg1, addHeapObject(arg2));
        var r0 = getDataViewMemory0().getInt32(retptr + 4 * 0, true);
        var r1 = getDataViewMemory0().getInt32(retptr + 4 * 1, true);
        if (r1) {
            throw takeObject(r0);
        }
    } finally {
        wasm.__wbindgen_add_to_stack_pointer(16);
    }
}


const __wbindgen_enum_BinaryType = ["blob", "arraybuffer"];


const __wbindgen_enum_RequestCache = ["default", "no-store", "reload", "no-cache", "force-cache", "only-if-cached"];
const BrowserApiFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_browserapi_free(ptr, 1));
const BrowserCallManagerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_browsercallmanager_free(ptr, 1));
const BrowserPushClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_browserpushclient_free(ptr, 1));
const BrowserRestClientFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_browserrestclient_free(ptr, 1));
const BrowserRtcManagerFinalization = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(ptr => wasm.__wbg_browserrtcmanager_free(ptr, 1));

function addHeapObject(obj) {
    if (heap_next === heap.length) heap.push(heap.length + 1);
    const idx = heap_next;
    heap_next = heap[idx];

    heap[idx] = obj;
    return idx;
}

function _assertClass(instance, klass) {
    if (!(instance instanceof klass)) {
        throw new Error(`expected instance of ${klass.name}`);
    }
}

const CLOSURE_DTORS = (typeof FinalizationRegistry === 'undefined')
    ? { register: () => {}, unregister: () => {} }
    : new FinalizationRegistry(state => wasm.__wbindgen_export5(state.a, state.b));

function debugString(val) {
    // primitive types
    const type = typeof val;
    if (type == 'number' || type == 'boolean' || val == null) {
        return  `${val}`;
    }
    if (type == 'string') {
        return `"${val}"`;
    }
    if (type == 'symbol') {
        const description = val.description;
        if (description == null) {
            return 'Symbol';
        } else {
            return `Symbol(${description})`;
        }
    }
    if (type == 'function') {
        const name = val.name;
        if (typeof name == 'string' && name.length > 0) {
            return `Function(${name})`;
        } else {
            return 'Function';
        }
    }
    // objects
    if (Array.isArray(val)) {
        const length = val.length;
        let debug = '[';
        if (length > 0) {
            debug += debugString(val[0]);
        }
        for(let i = 1; i < length; i++) {
            debug += ', ' + debugString(val[i]);
        }
        debug += ']';
        return debug;
    }
    // Test for built-in
    const builtInMatches = /\[object ([^\]]+)\]/.exec(toString.call(val));
    let className;
    if (builtInMatches && builtInMatches.length > 1) {
        className = builtInMatches[1];
    } else {
        // Failed to match the standard '[object ClassName]'
        return toString.call(val);
    }
    if (className == 'Object') {
        // we're a user defined class or Object
        // JSON.stringify avoids problems with cycles, and is generally much
        // easier than looping through ownProperties of `val`.
        try {
            return 'Object(' + JSON.stringify(val) + ')';
        } catch (_) {
            return 'Object';
        }
    }
    // errors
    if (val instanceof Error) {
        return `${val.name}: ${val.message}\n${val.stack}`;
    }
    // TODO we could test for more things here, like `Set`s and `Map`s.
    return className;
}

function dropObject(idx) {
    if (idx < 1028) return;
    heap[idx] = heap_next;
    heap_next = idx;
}

function getArrayU8FromWasm0(ptr, len) {
    ptr = ptr >>> 0;
    return getUint8ArrayMemory0().subarray(ptr / 1, ptr / 1 + len);
}

let cachedDataViewMemory0 = null;
function getDataViewMemory0() {
    if (cachedDataViewMemory0 === null || cachedDataViewMemory0.buffer.detached === true || (cachedDataViewMemory0.buffer.detached === undefined && cachedDataViewMemory0.buffer !== wasm.memory.buffer)) {
        cachedDataViewMemory0 = new DataView(wasm.memory.buffer);
    }
    return cachedDataViewMemory0;
}

function getStringFromWasm0(ptr, len) {
    return decodeText(ptr >>> 0, len);
}

let cachedUint8ArrayMemory0 = null;
function getUint8ArrayMemory0() {
    if (cachedUint8ArrayMemory0 === null || cachedUint8ArrayMemory0.byteLength === 0) {
        cachedUint8ArrayMemory0 = new Uint8Array(wasm.memory.buffer);
    }
    return cachedUint8ArrayMemory0;
}

function getObject(idx) { return heap[idx]; }

function handleError(f, args) {
    try {
        return f.apply(this, args);
    } catch (e) {
        wasm.__wbindgen_export3(addHeapObject(e));
    }
}

let heap = new Array(1024).fill(undefined);
heap.push(undefined, null, true, false);

let heap_next = heap.length;

function isLikeNone(x) {
    return x === undefined || x === null;
}

function makeMutClosure(arg0, arg1, f) {
    const state = { a: arg0, b: arg1, cnt: 1 };
    const real = (...args) => {

        // First up with a closure we increment the internal reference
        // count. This ensures that the Rust closure environment won't
        // be deallocated while we're invoking it.
        state.cnt++;
        const a = state.a;
        state.a = 0;
        try {
            return f(a, state.b, ...args);
        } finally {
            state.a = a;
            real._wbg_cb_unref();
        }
    };
    real._wbg_cb_unref = () => {
        if (--state.cnt === 0) {
            wasm.__wbindgen_export5(state.a, state.b);
            state.a = 0;
            CLOSURE_DTORS.unregister(state);
        }
    };
    CLOSURE_DTORS.register(real, state, state);
    return real;
}

function passArray8ToWasm0(arg, malloc) {
    const ptr = malloc(arg.length * 1, 1) >>> 0;
    getUint8ArrayMemory0().set(arg, ptr / 1);
    WASM_VECTOR_LEN = arg.length;
    return ptr;
}

function passStringToWasm0(arg, malloc, realloc) {
    if (realloc === undefined) {
        const buf = cachedTextEncoder.encode(arg);
        const ptr = malloc(buf.length, 1) >>> 0;
        getUint8ArrayMemory0().subarray(ptr, ptr + buf.length).set(buf);
        WASM_VECTOR_LEN = buf.length;
        return ptr;
    }

    let len = arg.length;
    let ptr = malloc(len, 1) >>> 0;

    const mem = getUint8ArrayMemory0();

    let offset = 0;

    for (; offset < len; offset++) {
        const code = arg.charCodeAt(offset);
        if (code > 0x7F) break;
        mem[ptr + offset] = code;
    }
    if (offset !== len) {
        if (offset !== 0) {
            arg = arg.slice(offset);
        }
        ptr = realloc(ptr, len, len = offset + arg.length * 3, 1) >>> 0;
        const view = getUint8ArrayMemory0().subarray(ptr + offset, ptr + len);
        const ret = cachedTextEncoder.encodeInto(arg, view);

        offset += ret.written;
        ptr = realloc(ptr, len, offset, 1) >>> 0;
    }

    WASM_VECTOR_LEN = offset;
    return ptr;
}

function takeObject(idx) {
    const ret = getObject(idx);
    dropObject(idx);
    return ret;
}

let cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
cachedTextDecoder.decode();
const MAX_SAFARI_DECODE_BYTES = 2146435072;
let numBytesDecoded = 0;
function decodeText(ptr, len) {
    numBytesDecoded += len;
    if (numBytesDecoded >= MAX_SAFARI_DECODE_BYTES) {
        cachedTextDecoder = new TextDecoder('utf-8', { ignoreBOM: true, fatal: true });
        cachedTextDecoder.decode();
        numBytesDecoded = len;
    }
    return cachedTextDecoder.decode(getUint8ArrayMemory0().subarray(ptr, ptr + len));
}

const cachedTextEncoder = new TextEncoder();

if (!('encodeInto' in cachedTextEncoder)) {
    cachedTextEncoder.encodeInto = function (arg, view) {
        const buf = cachedTextEncoder.encode(arg);
        view.set(buf);
        return {
            read: arg.length,
            written: buf.length
        };
    };
}

let WASM_VECTOR_LEN = 0;

let wasmModule, wasmInstance, wasm;
function __wbg_finalize_init(instance, module) {
    wasmInstance = instance;
    wasm = instance.exports;
    wasmModule = module;
    cachedDataViewMemory0 = null;
    cachedUint8ArrayMemory0 = null;
    wasm.__wbindgen_start();
    return wasm;
}

async function __wbg_load(module, imports) {
    if (typeof Response === 'function' && module instanceof Response) {
        if (!module.ok) {
            throw new Error(`failed to fetch Wasm: ${module.status} ${module.statusText} fetching '${module.url}'`);
        }

        if (typeof WebAssembly.instantiateStreaming === 'function') {
            try {
                return await WebAssembly.instantiateStreaming(module, imports);
            } catch (e) {
                const validResponse = expectedResponseType(module.type);

                if (validResponse && module.headers.get('Content-Type') !== 'application/wasm') {
                    console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", e);

                } else { throw e; }
            }
        }

        const bytes = await module.arrayBuffer();
        return await WebAssembly.instantiate(bytes, imports);
    } else {
        const instance = await WebAssembly.instantiate(module, imports);

        if (instance instanceof WebAssembly.Instance) {
            return { instance, module };
        } else {
            return instance;
        }
    }

    function expectedResponseType(type) {
        switch (type) {
            case 'basic': case 'cors': case 'default': return true;
        }
        return false;
    }
}

function initSync(module) {
    if (wasm !== undefined) return wasm;


    if (module !== undefined) {
        if (Object.getPrototypeOf(module) === Object.prototype) {
            ({module} = module)
        } else {
            console.warn('using deprecated parameters for `initSync()`; pass a single object instead')
        }
    }

    const imports = __wbg_get_imports();
    if (!(module instanceof WebAssembly.Module)) {
        module = new WebAssembly.Module(module);
    }
    const instance = new WebAssembly.Instance(module, imports);
    return __wbg_finalize_init(instance, module);
}

async function __wbg_init(module_or_path) {
    if (wasm !== undefined) return wasm;


    if (module_or_path !== undefined) {
        if (Object.getPrototypeOf(module_or_path) === Object.prototype) {
            ({module_or_path} = module_or_path)
        } else {
            console.warn('using deprecated parameters for the initialization function; pass a single object instead')
        }
    }

    if (module_or_path === undefined) {
        module_or_path = new URL('friendshub_core_wasm_bg.wasm', import.meta.url);
    }
    const imports = __wbg_get_imports();

    if (typeof module_or_path === 'string' || (typeof Request === 'function' && module_or_path instanceof Request) || (typeof URL === 'function' && module_or_path instanceof URL)) {
        module_or_path = fetch(module_or_path);
    }

    const { instance, module } = await __wbg_load(await module_or_path, imports);

    return __wbg_finalize_init(instance, module);
}

export { initSync, __wbg_init as default };
