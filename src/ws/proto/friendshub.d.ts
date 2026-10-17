import * as $protobuf from "protobufjs";
import Long = require("long");

/** Namespace fh. */
export namespace fh {

    /**
     * Properties of a ProtocolVersion.
     * @deprecated Use fh.ProtocolVersion.$Properties instead.
     */
    interface IProtocolVersion extends fh.ProtocolVersion.$Properties {
    }

    /** Represents a ProtocolVersion. */
    class ProtocolVersion {

        /**
         * Constructs a new ProtocolVersion.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ProtocolVersion.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ProtocolVersion major. */
        major: number;

        /** ProtocolVersion minor. */
        minor: number;

        /** ProtocolVersion patch. */
        patch: number;

        /**
         * Creates a new ProtocolVersion instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ProtocolVersion instance
         */
        static create(properties: fh.ProtocolVersion.$Shape): fh.ProtocolVersion & fh.ProtocolVersion.$Shape;
        static create(properties?: fh.ProtocolVersion.$Properties): fh.ProtocolVersion;

        /**
         * Encodes the specified ProtocolVersion message. Does not implicitly {@link fh.ProtocolVersion.verify|verify} messages.
         * @param message ProtocolVersion message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ProtocolVersion.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ProtocolVersion message, length delimited. Does not implicitly {@link fh.ProtocolVersion.verify|verify} messages.
         * @param message ProtocolVersion message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ProtocolVersion.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ProtocolVersion message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ProtocolVersion & fh.ProtocolVersion.$Shape} ProtocolVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ProtocolVersion & fh.ProtocolVersion.$Shape;

        /**
         * Decodes a ProtocolVersion message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ProtocolVersion & fh.ProtocolVersion.$Shape} ProtocolVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ProtocolVersion & fh.ProtocolVersion.$Shape;

        /**
         * Verifies a ProtocolVersion message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ProtocolVersion message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ProtocolVersion
         */
        static fromObject(object: { [k: string]: any }): fh.ProtocolVersion;

        /**
         * Creates a plain object from a ProtocolVersion message. Also converts values to other types if specified.
         * @param message ProtocolVersion
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ProtocolVersion, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ProtocolVersion to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ProtocolVersion
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ProtocolVersion {

        /** Properties of a ProtocolVersion. */
        interface $Properties {

            /** ProtocolVersion major */
            major?: (number|null);

            /** ProtocolVersion minor */
            minor?: (number|null);

            /** ProtocolVersion patch */
            patch?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ProtocolVersion. */
        type $Shape = fh.ProtocolVersion.$Properties;
    }

    /**
     * Properties of an Envelope.
     * @deprecated Use fh.Envelope.$Properties instead.
     */
    interface IEnvelope extends fh.Envelope.$Properties {
    }

    /** Represents an Envelope. */
    class Envelope {

        /**
         * Constructs a new Envelope.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.Envelope.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Envelope envelopeId. */
        envelopeId: Uint8Array;

        /** Envelope senderAccountId. */
        senderAccountId: Uint8Array;

        /** Envelope senderDeviceNumber. */
        senderDeviceNumber: number;

        /** Envelope recipientAccountId. */
        recipientAccountId: Uint8Array;

        /** Envelope recipientDeviceNumber. */
        recipientDeviceNumber: number;

        /** Envelope envelopeType. */
        envelopeType: fh.EnvelopeType;

        /** Envelope isPrekeyMessage. */
        isPrekeyMessage: boolean;

        /** Envelope ciphertext. */
        ciphertext: Uint8Array;

        /** Envelope clientTimestamp. */
        clientTimestamp: (number|Long);

        /** Envelope conversationId. */
        conversationId: Uint8Array;

        /** Envelope senderIsBot. */
        senderIsBot: boolean;

        /** Envelope sendAt. */
        sendAt: (number|Long);

        /**
         * Creates a new Envelope instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Envelope instance
         */
        static create(properties: fh.Envelope.$Shape): fh.Envelope & fh.Envelope.$Shape;
        static create(properties?: fh.Envelope.$Properties): fh.Envelope;

        /**
         * Encodes the specified Envelope message. Does not implicitly {@link fh.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.Envelope.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Envelope message, length delimited. Does not implicitly {@link fh.Envelope.verify|verify} messages.
         * @param message Envelope message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.Envelope.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.Envelope & fh.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.Envelope & fh.Envelope.$Shape;

        /**
         * Decodes an Envelope message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.Envelope & fh.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.Envelope & fh.Envelope.$Shape;

        /**
         * Verifies an Envelope message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an Envelope message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Envelope
         */
        static fromObject(object: { [k: string]: any }): fh.Envelope;

        /**
         * Creates a plain object from an Envelope message. Also converts values to other types if specified.
         * @param message Envelope
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.Envelope, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Envelope to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Envelope
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Envelope {

        /** Properties of an Envelope. */
        interface $Properties {

            /** Envelope envelopeId */
            envelopeId?: (Uint8Array|null);

            /** Envelope senderAccountId */
            senderAccountId?: (Uint8Array|null);

            /** Envelope senderDeviceNumber */
            senderDeviceNumber?: (number|null);

            /** Envelope recipientAccountId */
            recipientAccountId?: (Uint8Array|null);

            /** Envelope recipientDeviceNumber */
            recipientDeviceNumber?: (number|null);

            /** Envelope envelopeType */
            envelopeType?: (fh.EnvelopeType|null);

            /** Envelope isPrekeyMessage */
            isPrekeyMessage?: (boolean|null);

            /** Envelope ciphertext */
            ciphertext?: (Uint8Array|null);

            /** Envelope clientTimestamp */
            clientTimestamp?: (number|Long|null);

            /** Envelope conversationId */
            conversationId?: (Uint8Array|null);

            /** Envelope senderIsBot */
            senderIsBot?: (boolean|null);

            /** Envelope sendAt */
            sendAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an Envelope. */
        type $Shape = fh.Envelope.$Properties;
    }

    /** EnvelopeType enum. */
    enum EnvelopeType {

        /** ENVELOPE_TYPE_UNSPECIFIED value */
        ENVELOPE_TYPE_UNSPECIFIED = 0,

        /** ENVELOPE_TYPE_MESSAGE value */
        ENVELOPE_TYPE_MESSAGE = 1,

        /** ENVELOPE_TYPE_SYNC value */
        ENVELOPE_TYPE_SYNC = 2,

        /** ENVELOPE_TYPE_SENDER_KEY value */
        ENVELOPE_TYPE_SENDER_KEY = 3,

        /** ENVELOPE_TYPE_EDIT value */
        ENVELOPE_TYPE_EDIT = 4,

        /** ENVELOPE_TYPE_DELETE value */
        ENVELOPE_TYPE_DELETE = 5,

        /** ENVELOPE_TYPE_REACTION value */
        ENVELOPE_TYPE_REACTION = 6,

        /** ENVELOPE_TYPE_READ_RECEIPT value */
        ENVELOPE_TYPE_READ_RECEIPT = 7,

        /** ENVELOPE_TYPE_TYPING value */
        ENVELOPE_TYPE_TYPING = 8,

        /** ENVELOPE_TYPE_ATTACHMENT_KEY value */
        ENVELOPE_TYPE_ATTACHMENT_KEY = 9,

        /** ENVELOPE_TYPE_CALL_OFFER value */
        ENVELOPE_TYPE_CALL_OFFER = 10,

        /** ENVELOPE_TYPE_CALL_ANSWER value */
        ENVELOPE_TYPE_CALL_ANSWER = 11,

        /** ENVELOPE_TYPE_CALL_ICE value */
        ENVELOPE_TYPE_CALL_ICE = 12,

        /** ENVELOPE_TYPE_CALL_HANGUP value */
        ENVELOPE_TYPE_CALL_HANGUP = 13,

        /** ENVELOPE_TYPE_CALL_REJECT value */
        ENVELOPE_TYPE_CALL_REJECT = 14,

        /** ENVELOPE_TYPE_BOT_MESSAGE value */
        ENVELOPE_TYPE_BOT_MESSAGE = 15
    }

    /**
     * Properties of a ClientFrame.
     * @deprecated Use fh.ClientFrame.$Properties instead.
     */
    interface IClientFrame extends fh.ClientFrame.$Properties {
    }

    /** Represents a ClientFrame. */
    class ClientFrame {

        /**
         * Constructs a new ClientFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ClientFrame.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ClientFrame hello. */
        hello?: (fh.ClientHello.$Properties|null);

        /** ClientFrame upload. */
        upload?: (fh.EnvelopeUpload.$Properties|null);

        /** ClientFrame ack. */
        ack?: (fh.EnvelopeAck.$Properties|null);

        /** ClientFrame ping. */
        ping?: (fh.Ping.$Properties|null);

        /** ClientFrame typing. */
        typing?: (fh.TypingFrame.$Properties|null);

        /** ClientFrame historyRequest. */
        historyRequest?: (fh.HistoryRequest.$Properties|null);

        /** ClientFrame nudge. */
        nudge?: (fh.Nudge.$Properties|null);

        /** ClientFrame callSignal. */
        callSignal?: (fh.CallSignal.$Properties|null);

        /** ClientFrame kind. */
        kind?: ("hello"|"upload"|"ack"|"ping"|"typing"|"historyRequest"|"nudge"|"callSignal");

        /**
         * Creates a new ClientFrame instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ClientFrame instance
         */
        static create(properties: fh.ClientFrame.$Shape): fh.ClientFrame & fh.ClientFrame.$Shape;
        static create(properties?: fh.ClientFrame.$Properties): fh.ClientFrame;

        /**
         * Encodes the specified ClientFrame message. Does not implicitly {@link fh.ClientFrame.verify|verify} messages.
         * @param message ClientFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ClientFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ClientFrame message, length delimited. Does not implicitly {@link fh.ClientFrame.verify|verify} messages.
         * @param message ClientFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ClientFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClientFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ClientFrame & fh.ClientFrame.$Shape} ClientFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ClientFrame & fh.ClientFrame.$Shape;

        /**
         * Decodes a ClientFrame message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ClientFrame & fh.ClientFrame.$Shape} ClientFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ClientFrame & fh.ClientFrame.$Shape;

        /**
         * Verifies a ClientFrame message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ClientFrame message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ClientFrame
         */
        static fromObject(object: { [k: string]: any }): fh.ClientFrame;

        /**
         * Creates a plain object from a ClientFrame message. Also converts values to other types if specified.
         * @param message ClientFrame
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ClientFrame, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ClientFrame to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ClientFrame
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ClientFrame {

        /** Properties of a ClientFrame. */
        interface $Properties {

            /** ClientFrame hello */
            hello?: (fh.ClientHello.$Properties|null);

            /** ClientFrame upload */
            upload?: (fh.EnvelopeUpload.$Properties|null);

            /** ClientFrame ack */
            ack?: (fh.EnvelopeAck.$Properties|null);

            /** ClientFrame ping */
            ping?: (fh.Ping.$Properties|null);

            /** ClientFrame typing */
            typing?: (fh.TypingFrame.$Properties|null);

            /** ClientFrame historyRequest */
            historyRequest?: (fh.HistoryRequest.$Properties|null);

            /** ClientFrame nudge */
            nudge?: (fh.Nudge.$Properties|null);

            /** ClientFrame callSignal */
            callSignal?: (fh.CallSignal.$Properties|null);

            /** ClientFrame kind */
            kind?: ("hello"|"upload"|"ack"|"ping"|"typing"|"historyRequest"|"nudge"|"callSignal");

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Narrowed shape of a ClientFrame. */
        type $Shape = {
          hello?: fh.ClientHello.$Shape|null;
          upload?: fh.EnvelopeUpload.$Shape|null;
          ack?: fh.EnvelopeAck.$Shape|null;
          ping?: fh.Ping.$Shape|null;
          typing?: fh.TypingFrame.$Shape|null;
          historyRequest?: fh.HistoryRequest.$Shape|null;
          nudge?: fh.Nudge.$Shape|null;
          callSignal?: fh.CallSignal.$Shape|null;
          $unknowns?: Uint8Array[];
        } & (
          ({ kind?: undefined; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "hello"; hello: fh.ClientHello.$Shape; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "upload"; hello?: null; upload: fh.EnvelopeUpload.$Shape; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "ack"; hello?: null; upload?: null; ack: fh.EnvelopeAck.$Shape; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "ping"; hello?: null; upload?: null; ack?: null; ping: fh.Ping.$Shape; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "typing"; hello?: null; upload?: null; ack?: null; ping?: null; typing: fh.TypingFrame.$Shape; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "historyRequest"; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest: fh.HistoryRequest.$Shape; nudge?: null; callSignal?: null }|{ kind?: "nudge"; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge: fh.Nudge.$Shape; callSignal?: null }|{ kind?: "callSignal"; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal: fh.CallSignal.$Shape })
        );
    }

    /**
     * Properties of a ClientHello.
     * @deprecated Use fh.ClientHello.$Properties instead.
     */
    interface IClientHello extends fh.ClientHello.$Properties {
    }

    /** Represents a ClientHello. */
    class ClientHello {

        /**
         * Constructs a new ClientHello.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ClientHello.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ClientHello sessionToken. */
        sessionToken: string;

        /** ClientHello deviceNumber. */
        deviceNumber: number;

        /** ClientHello protocolMajor. */
        protocolMajor: number;

        /** ClientHello protocolMinor. */
        protocolMinor: number;

        /** ClientHello protocolPatch. */
        protocolPatch: number;

        /** ClientHello clientName. */
        clientName: string;

        /** ClientHello clientVersion. */
        clientVersion: string;

        /**
         * Creates a new ClientHello instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ClientHello instance
         */
        static create(properties: fh.ClientHello.$Shape): fh.ClientHello & fh.ClientHello.$Shape;
        static create(properties?: fh.ClientHello.$Properties): fh.ClientHello;

        /**
         * Encodes the specified ClientHello message. Does not implicitly {@link fh.ClientHello.verify|verify} messages.
         * @param message ClientHello message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ClientHello.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ClientHello message, length delimited. Does not implicitly {@link fh.ClientHello.verify|verify} messages.
         * @param message ClientHello message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ClientHello.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ClientHello message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ClientHello & fh.ClientHello.$Shape} ClientHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ClientHello & fh.ClientHello.$Shape;

        /**
         * Decodes a ClientHello message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ClientHello & fh.ClientHello.$Shape} ClientHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ClientHello & fh.ClientHello.$Shape;

        /**
         * Verifies a ClientHello message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ClientHello message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ClientHello
         */
        static fromObject(object: { [k: string]: any }): fh.ClientHello;

        /**
         * Creates a plain object from a ClientHello message. Also converts values to other types if specified.
         * @param message ClientHello
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ClientHello, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ClientHello to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ClientHello
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ClientHello {

        /** Properties of a ClientHello. */
        interface $Properties {

            /** ClientHello sessionToken */
            sessionToken?: (string|null);

            /** ClientHello deviceNumber */
            deviceNumber?: (number|null);

            /** ClientHello protocolMajor */
            protocolMajor?: (number|null);

            /** ClientHello protocolMinor */
            protocolMinor?: (number|null);

            /** ClientHello protocolPatch */
            protocolPatch?: (number|null);

            /** ClientHello clientName */
            clientName?: (string|null);

            /** ClientHello clientVersion */
            clientVersion?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ClientHello. */
        type $Shape = fh.ClientHello.$Properties;
    }

    /**
     * Properties of an EnvelopeUpload.
     * @deprecated Use fh.EnvelopeUpload.$Properties instead.
     */
    interface IEnvelopeUpload extends fh.EnvelopeUpload.$Properties {
    }

    /** Represents an EnvelopeUpload. */
    class EnvelopeUpload {

        /**
         * Constructs a new EnvelopeUpload.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.EnvelopeUpload.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** EnvelopeUpload envelopes. */
        envelopes: fh.Envelope.$Properties[];

        /**
         * Creates a new EnvelopeUpload instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EnvelopeUpload instance
         */
        static create(properties: fh.EnvelopeUpload.$Shape): fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape;
        static create(properties?: fh.EnvelopeUpload.$Properties): fh.EnvelopeUpload;

        /**
         * Encodes the specified EnvelopeUpload message. Does not implicitly {@link fh.EnvelopeUpload.verify|verify} messages.
         * @param message EnvelopeUpload message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.EnvelopeUpload.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EnvelopeUpload message, length delimited. Does not implicitly {@link fh.EnvelopeUpload.verify|verify} messages.
         * @param message EnvelopeUpload message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.EnvelopeUpload.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EnvelopeUpload message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape} EnvelopeUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape;

        /**
         * Decodes an EnvelopeUpload message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape} EnvelopeUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape;

        /**
         * Verifies an EnvelopeUpload message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EnvelopeUpload message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EnvelopeUpload
         */
        static fromObject(object: { [k: string]: any }): fh.EnvelopeUpload;

        /**
         * Creates a plain object from an EnvelopeUpload message. Also converts values to other types if specified.
         * @param message EnvelopeUpload
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.EnvelopeUpload, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EnvelopeUpload to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for EnvelopeUpload
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace EnvelopeUpload {

        /** Properties of an EnvelopeUpload. */
        interface $Properties {

            /** EnvelopeUpload envelopes */
            envelopes?: (fh.Envelope.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an EnvelopeUpload. */
        type $Shape = fh.EnvelopeUpload.$Properties;
    }

    /**
     * Properties of an EnvelopeAck.
     * @deprecated Use fh.EnvelopeAck.$Properties instead.
     */
    interface IEnvelopeAck extends fh.EnvelopeAck.$Properties {
    }

    /** Represents an EnvelopeAck. */
    class EnvelopeAck {

        /**
         * Constructs a new EnvelopeAck.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.EnvelopeAck.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** EnvelopeAck envelopeIds. */
        envelopeIds: Uint8Array[];

        /** EnvelopeAck serverTimestamps. */
        serverTimestamps: (number|Long)[];

        /**
         * Creates a new EnvelopeAck instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EnvelopeAck instance
         */
        static create(properties: fh.EnvelopeAck.$Shape): fh.EnvelopeAck & fh.EnvelopeAck.$Shape;
        static create(properties?: fh.EnvelopeAck.$Properties): fh.EnvelopeAck;

        /**
         * Encodes the specified EnvelopeAck message. Does not implicitly {@link fh.EnvelopeAck.verify|verify} messages.
         * @param message EnvelopeAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.EnvelopeAck.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EnvelopeAck message, length delimited. Does not implicitly {@link fh.EnvelopeAck.verify|verify} messages.
         * @param message EnvelopeAck message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.EnvelopeAck.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EnvelopeAck message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.EnvelopeAck & fh.EnvelopeAck.$Shape} EnvelopeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.EnvelopeAck & fh.EnvelopeAck.$Shape;

        /**
         * Decodes an EnvelopeAck message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.EnvelopeAck & fh.EnvelopeAck.$Shape} EnvelopeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.EnvelopeAck & fh.EnvelopeAck.$Shape;

        /**
         * Verifies an EnvelopeAck message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EnvelopeAck message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EnvelopeAck
         */
        static fromObject(object: { [k: string]: any }): fh.EnvelopeAck;

        /**
         * Creates a plain object from an EnvelopeAck message. Also converts values to other types if specified.
         * @param message EnvelopeAck
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.EnvelopeAck, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EnvelopeAck to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for EnvelopeAck
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace EnvelopeAck {

        /** Properties of an EnvelopeAck. */
        interface $Properties {

            /** EnvelopeAck envelopeIds */
            envelopeIds?: (Uint8Array[]|null);

            /** EnvelopeAck serverTimestamps */
            serverTimestamps?: ((number|Long)[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an EnvelopeAck. */
        type $Shape = fh.EnvelopeAck.$Properties;
    }

    /**
     * Properties of a Ping.
     * @deprecated Use fh.Ping.$Properties instead.
     */
    interface IPing extends fh.Ping.$Properties {
    }

    /** Represents a Ping. */
    class Ping {

        /**
         * Constructs a new Ping.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.Ping.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Ping clientTimestamp. */
        clientTimestamp: (number|Long);

        /**
         * Creates a new Ping instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Ping instance
         */
        static create(properties: fh.Ping.$Shape): fh.Ping & fh.Ping.$Shape;
        static create(properties?: fh.Ping.$Properties): fh.Ping;

        /**
         * Encodes the specified Ping message. Does not implicitly {@link fh.Ping.verify|verify} messages.
         * @param message Ping message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.Ping.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Ping message, length delimited. Does not implicitly {@link fh.Ping.verify|verify} messages.
         * @param message Ping message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.Ping.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Ping message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.Ping & fh.Ping.$Shape} Ping
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.Ping & fh.Ping.$Shape;

        /**
         * Decodes a Ping message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.Ping & fh.Ping.$Shape} Ping
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.Ping & fh.Ping.$Shape;

        /**
         * Verifies a Ping message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Ping message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Ping
         */
        static fromObject(object: { [k: string]: any }): fh.Ping;

        /**
         * Creates a plain object from a Ping message. Also converts values to other types if specified.
         * @param message Ping
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.Ping, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Ping to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Ping
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Ping {

        /** Properties of a Ping. */
        interface $Properties {

            /** Ping clientTimestamp */
            clientTimestamp?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Ping. */
        type $Shape = fh.Ping.$Properties;
    }

    /**
     * Properties of a ServerFrame.
     * @deprecated Use fh.ServerFrame.$Properties instead.
     */
    interface IServerFrame extends fh.ServerFrame.$Properties {
    }

    /** Represents a ServerFrame. */
    class ServerFrame {

        /**
         * Constructs a new ServerFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ServerFrame.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ServerFrame hello. */
        hello?: (fh.ServerHello.$Properties|null);

        /** ServerFrame delivery. */
        delivery?: (fh.EnvelopeDelivery.$Properties|null);

        /** ServerFrame receipt. */
        receipt?: (fh.EnvelopeAck.$Properties|null);

        /** ServerFrame pong. */
        pong?: (fh.Pong.$Properties|null);

        /** ServerFrame error. */
        error?: (fh.ErrorFrame.$Properties|null);

        /** ServerFrame presence. */
        presence?: (fh.PresenceUpdate.$Properties|null);

        /** ServerFrame botMessage. */
        botMessage?: (fh.BotMessageDelivery.$Properties|null);

        /** ServerFrame channelPost. */
        channelPost?: (fh.ChannelPostDelivery.$Properties|null);

        /** ServerFrame typing. */
        typing?: (fh.TypingDelivery.$Properties|null);

        /** ServerFrame readReceipt. */
        readReceipt?: (fh.ReadReceiptDelivery.$Properties|null);

        /** ServerFrame conversationUpdated. */
        conversationUpdated?: (fh.ConversationUpdatedDelivery.$Properties|null);

        /** ServerFrame historyRequestRelay. */
        historyRequestRelay?: (fh.HistoryRequestRelay.$Properties|null);

        /** ServerFrame nudge. */
        nudge?: (fh.NudgeDelivery.$Properties|null);

        /** ServerFrame nudgeResult. */
        nudgeResult?: (fh.NudgeResult.$Properties|null);

        /** ServerFrame conversationExpired. */
        conversationExpired?: (fh.ConversationExpiredDelivery.$Properties|null);

        /** ServerFrame scheduledCreated. */
        scheduledCreated?: (fh.ScheduledEnvelopeCreated.$Properties|null);

        /** ServerFrame scheduledCancelled. */
        scheduledCancelled?: (fh.ScheduledEnvelopeCancelled.$Properties|null);

        /** ServerFrame foldersUpdated. */
        foldersUpdated?: (fh.FoldersUpdated.$Properties|null);

        /** ServerFrame callSignal. */
        callSignal?: (fh.CallSignal.$Properties|null);

        /** ServerFrame botMessageEdited. */
        botMessageEdited?: (fh.BotMessageEdited.$Properties|null);

        /** ServerFrame botMessageDeleted. */
        botMessageDeleted?: (fh.BotMessageDeleted.$Properties|null);

        /** ServerFrame botCallbackAnswered. */
        botCallbackAnswered?: (fh.BotCallbackAnswered.$Properties|null);

        /** ServerFrame pollUpdated. */
        pollUpdated?: (fh.PollUpdated.$Properties|null);

        /** ServerFrame pollDeleted. */
        pollDeleted?: (fh.PollDeleted.$Properties|null);

        /** ServerFrame kind. */
        kind?: ("hello"|"delivery"|"receipt"|"pong"|"error"|"presence"|"botMessage"|"channelPost"|"typing"|"readReceipt"|"conversationUpdated"|"historyRequestRelay"|"nudge"|"nudgeResult"|"conversationExpired"|"scheduledCreated"|"scheduledCancelled"|"foldersUpdated"|"callSignal"|"botMessageEdited"|"botMessageDeleted"|"botCallbackAnswered"|"pollUpdated"|"pollDeleted");

        /**
         * Creates a new ServerFrame instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ServerFrame instance
         */
        static create(properties: fh.ServerFrame.$Shape): fh.ServerFrame & fh.ServerFrame.$Shape;
        static create(properties?: fh.ServerFrame.$Properties): fh.ServerFrame;

        /**
         * Encodes the specified ServerFrame message. Does not implicitly {@link fh.ServerFrame.verify|verify} messages.
         * @param message ServerFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ServerFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ServerFrame message, length delimited. Does not implicitly {@link fh.ServerFrame.verify|verify} messages.
         * @param message ServerFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ServerFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ServerFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ServerFrame & fh.ServerFrame.$Shape} ServerFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ServerFrame & fh.ServerFrame.$Shape;

        /**
         * Decodes a ServerFrame message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ServerFrame & fh.ServerFrame.$Shape} ServerFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ServerFrame & fh.ServerFrame.$Shape;

        /**
         * Verifies a ServerFrame message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ServerFrame message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ServerFrame
         */
        static fromObject(object: { [k: string]: any }): fh.ServerFrame;

        /**
         * Creates a plain object from a ServerFrame message. Also converts values to other types if specified.
         * @param message ServerFrame
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ServerFrame, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ServerFrame to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ServerFrame
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ServerFrame {

        /** Properties of a ServerFrame. */
        interface $Properties {

            /** ServerFrame hello */
            hello?: (fh.ServerHello.$Properties|null);

            /** ServerFrame delivery */
            delivery?: (fh.EnvelopeDelivery.$Properties|null);

            /** ServerFrame receipt */
            receipt?: (fh.EnvelopeAck.$Properties|null);

            /** ServerFrame pong */
            pong?: (fh.Pong.$Properties|null);

            /** ServerFrame error */
            error?: (fh.ErrorFrame.$Properties|null);

            /** ServerFrame presence */
            presence?: (fh.PresenceUpdate.$Properties|null);

            /** ServerFrame botMessage */
            botMessage?: (fh.BotMessageDelivery.$Properties|null);

            /** ServerFrame channelPost */
            channelPost?: (fh.ChannelPostDelivery.$Properties|null);

            /** ServerFrame typing */
            typing?: (fh.TypingDelivery.$Properties|null);

            /** ServerFrame readReceipt */
            readReceipt?: (fh.ReadReceiptDelivery.$Properties|null);

            /** ServerFrame conversationUpdated */
            conversationUpdated?: (fh.ConversationUpdatedDelivery.$Properties|null);

            /** ServerFrame historyRequestRelay */
            historyRequestRelay?: (fh.HistoryRequestRelay.$Properties|null);

            /** ServerFrame nudge */
            nudge?: (fh.NudgeDelivery.$Properties|null);

            /** ServerFrame nudgeResult */
            nudgeResult?: (fh.NudgeResult.$Properties|null);

            /** ServerFrame conversationExpired */
            conversationExpired?: (fh.ConversationExpiredDelivery.$Properties|null);

            /** ServerFrame scheduledCreated */
            scheduledCreated?: (fh.ScheduledEnvelopeCreated.$Properties|null);

            /** ServerFrame scheduledCancelled */
            scheduledCancelled?: (fh.ScheduledEnvelopeCancelled.$Properties|null);

            /** ServerFrame foldersUpdated */
            foldersUpdated?: (fh.FoldersUpdated.$Properties|null);

            /** ServerFrame callSignal */
            callSignal?: (fh.CallSignal.$Properties|null);

            /** ServerFrame botMessageEdited */
            botMessageEdited?: (fh.BotMessageEdited.$Properties|null);

            /** ServerFrame botMessageDeleted */
            botMessageDeleted?: (fh.BotMessageDeleted.$Properties|null);

            /** ServerFrame botCallbackAnswered */
            botCallbackAnswered?: (fh.BotCallbackAnswered.$Properties|null);

            /** ServerFrame pollUpdated */
            pollUpdated?: (fh.PollUpdated.$Properties|null);

            /** ServerFrame pollDeleted */
            pollDeleted?: (fh.PollDeleted.$Properties|null);

            /** ServerFrame kind */
            kind?: ("hello"|"delivery"|"receipt"|"pong"|"error"|"presence"|"botMessage"|"channelPost"|"typing"|"readReceipt"|"conversationUpdated"|"historyRequestRelay"|"nudge"|"nudgeResult"|"conversationExpired"|"scheduledCreated"|"scheduledCancelled"|"foldersUpdated"|"callSignal"|"botMessageEdited"|"botMessageDeleted"|"botCallbackAnswered"|"pollUpdated"|"pollDeleted");

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Narrowed shape of a ServerFrame. */
        type $Shape = {
          hello?: fh.ServerHello.$Shape|null;
          delivery?: fh.EnvelopeDelivery.$Shape|null;
          receipt?: fh.EnvelopeAck.$Shape|null;
          pong?: fh.Pong.$Shape|null;
          error?: fh.ErrorFrame.$Shape|null;
          presence?: fh.PresenceUpdate.$Shape|null;
          botMessage?: fh.BotMessageDelivery.$Shape|null;
          channelPost?: fh.ChannelPostDelivery.$Shape|null;
          typing?: fh.TypingDelivery.$Shape|null;
          readReceipt?: fh.ReadReceiptDelivery.$Shape|null;
          conversationUpdated?: fh.ConversationUpdatedDelivery.$Shape|null;
          historyRequestRelay?: fh.HistoryRequestRelay.$Shape|null;
          nudge?: fh.NudgeDelivery.$Shape|null;
          nudgeResult?: fh.NudgeResult.$Shape|null;
          conversationExpired?: fh.ConversationExpiredDelivery.$Shape|null;
          scheduledCreated?: fh.ScheduledEnvelopeCreated.$Shape|null;
          scheduledCancelled?: fh.ScheduledEnvelopeCancelled.$Shape|null;
          foldersUpdated?: fh.FoldersUpdated.$Shape|null;
          callSignal?: fh.CallSignal.$Shape|null;
          botMessageEdited?: fh.BotMessageEdited.$Shape|null;
          botMessageDeleted?: fh.BotMessageDeleted.$Shape|null;
          botCallbackAnswered?: fh.BotCallbackAnswered.$Shape|null;
          pollUpdated?: fh.PollUpdated.$Shape|null;
          pollDeleted?: fh.PollDeleted.$Shape|null;
          $unknowns?: Uint8Array[];
        } & (
          ({ kind?: undefined; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "hello"; hello: fh.ServerHello.$Shape; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "delivery"; hello?: null; delivery: fh.EnvelopeDelivery.$Shape; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "receipt"; hello?: null; delivery?: null; receipt: fh.EnvelopeAck.$Shape; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "pong"; hello?: null; delivery?: null; receipt?: null; pong: fh.Pong.$Shape; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "error"; hello?: null; delivery?: null; receipt?: null; pong?: null; error: fh.ErrorFrame.$Shape; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "presence"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence: fh.PresenceUpdate.$Shape; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botMessage"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage: fh.BotMessageDelivery.$Shape; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "channelPost"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost: fh.ChannelPostDelivery.$Shape; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "typing"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing: fh.TypingDelivery.$Shape; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "readReceipt"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt: fh.ReadReceiptDelivery.$Shape; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "conversationUpdated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated: fh.ConversationUpdatedDelivery.$Shape; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "historyRequestRelay"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay: fh.HistoryRequestRelay.$Shape; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "nudge"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge: fh.NudgeDelivery.$Shape; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "nudgeResult"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult: fh.NudgeResult.$Shape; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "conversationExpired"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired: fh.ConversationExpiredDelivery.$Shape; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "scheduledCreated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated: fh.ScheduledEnvelopeCreated.$Shape; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "scheduledCancelled"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled: fh.ScheduledEnvelopeCancelled.$Shape; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "foldersUpdated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated: fh.FoldersUpdated.$Shape; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "callSignal"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal: fh.CallSignal.$Shape; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botMessageEdited"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited: fh.BotMessageEdited.$Shape; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botMessageDeleted"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted: fh.BotMessageDeleted.$Shape; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botCallbackAnswered"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered: fh.BotCallbackAnswered.$Shape; pollUpdated?: null; pollDeleted?: null }|{ kind?: "pollUpdated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated: fh.PollUpdated.$Shape; pollDeleted?: null }|{ kind?: "pollDeleted"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted: fh.PollDeleted.$Shape })
        );
    }

    /**
     * Properties of a ServerHello.
     * @deprecated Use fh.ServerHello.$Properties instead.
     */
    interface IServerHello extends fh.ServerHello.$Properties {
    }

    /** Represents a ServerHello. */
    class ServerHello {

        /**
         * Constructs a new ServerHello.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ServerHello.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ServerHello sessionId. */
        sessionId: string;

        /** ServerHello accountId. */
        accountId: Uint8Array;

        /** ServerHello deviceNumber. */
        deviceNumber: number;

        /** ServerHello serverTimestamp. */
        serverTimestamp: (number|Long);

        /** ServerHello protocolMajor. */
        protocolMajor: number;

        /** ServerHello protocolMinor. */
        protocolMinor: number;

        /** ServerHello protocolPatch. */
        protocolPatch: number;

        /**
         * Creates a new ServerHello instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ServerHello instance
         */
        static create(properties: fh.ServerHello.$Shape): fh.ServerHello & fh.ServerHello.$Shape;
        static create(properties?: fh.ServerHello.$Properties): fh.ServerHello;

        /**
         * Encodes the specified ServerHello message. Does not implicitly {@link fh.ServerHello.verify|verify} messages.
         * @param message ServerHello message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ServerHello.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ServerHello message, length delimited. Does not implicitly {@link fh.ServerHello.verify|verify} messages.
         * @param message ServerHello message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ServerHello.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ServerHello message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ServerHello & fh.ServerHello.$Shape} ServerHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ServerHello & fh.ServerHello.$Shape;

        /**
         * Decodes a ServerHello message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ServerHello & fh.ServerHello.$Shape} ServerHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ServerHello & fh.ServerHello.$Shape;

        /**
         * Verifies a ServerHello message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ServerHello message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ServerHello
         */
        static fromObject(object: { [k: string]: any }): fh.ServerHello;

        /**
         * Creates a plain object from a ServerHello message. Also converts values to other types if specified.
         * @param message ServerHello
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ServerHello, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ServerHello to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ServerHello
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ServerHello {

        /** Properties of a ServerHello. */
        interface $Properties {

            /** ServerHello sessionId */
            sessionId?: (string|null);

            /** ServerHello accountId */
            accountId?: (Uint8Array|null);

            /** ServerHello deviceNumber */
            deviceNumber?: (number|null);

            /** ServerHello serverTimestamp */
            serverTimestamp?: (number|Long|null);

            /** ServerHello protocolMajor */
            protocolMajor?: (number|null);

            /** ServerHello protocolMinor */
            protocolMinor?: (number|null);

            /** ServerHello protocolPatch */
            protocolPatch?: (number|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ServerHello. */
        type $Shape = fh.ServerHello.$Properties;
    }

    /**
     * Properties of an EnvelopeDelivery.
     * @deprecated Use fh.EnvelopeDelivery.$Properties instead.
     */
    interface IEnvelopeDelivery extends fh.EnvelopeDelivery.$Properties {
    }

    /** Represents an EnvelopeDelivery. */
    class EnvelopeDelivery {

        /**
         * Constructs a new EnvelopeDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.EnvelopeDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** EnvelopeDelivery envelopes. */
        envelopes: fh.Envelope.$Properties[];

        /**
         * Creates a new EnvelopeDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns EnvelopeDelivery instance
         */
        static create(properties: fh.EnvelopeDelivery.$Shape): fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape;
        static create(properties?: fh.EnvelopeDelivery.$Properties): fh.EnvelopeDelivery;

        /**
         * Encodes the specified EnvelopeDelivery message. Does not implicitly {@link fh.EnvelopeDelivery.verify|verify} messages.
         * @param message EnvelopeDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.EnvelopeDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified EnvelopeDelivery message, length delimited. Does not implicitly {@link fh.EnvelopeDelivery.verify|verify} messages.
         * @param message EnvelopeDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.EnvelopeDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an EnvelopeDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape} EnvelopeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape;

        /**
         * Decodes an EnvelopeDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape} EnvelopeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape;

        /**
         * Verifies an EnvelopeDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an EnvelopeDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns EnvelopeDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.EnvelopeDelivery;

        /**
         * Creates a plain object from an EnvelopeDelivery message. Also converts values to other types if specified.
         * @param message EnvelopeDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.EnvelopeDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this EnvelopeDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for EnvelopeDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace EnvelopeDelivery {

        /** Properties of an EnvelopeDelivery. */
        interface $Properties {

            /** EnvelopeDelivery envelopes */
            envelopes?: (fh.Envelope.$Properties[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an EnvelopeDelivery. */
        type $Shape = fh.EnvelopeDelivery.$Properties;
    }

    /**
     * Properties of a Pong.
     * @deprecated Use fh.Pong.$Properties instead.
     */
    interface IPong extends fh.Pong.$Properties {
    }

    /** Represents a Pong. */
    class Pong {

        /**
         * Constructs a new Pong.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.Pong.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Pong clientTimestamp. */
        clientTimestamp: (number|Long);

        /** Pong serverTimestamp. */
        serverTimestamp: (number|Long);

        /**
         * Creates a new Pong instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Pong instance
         */
        static create(properties: fh.Pong.$Shape): fh.Pong & fh.Pong.$Shape;
        static create(properties?: fh.Pong.$Properties): fh.Pong;

        /**
         * Encodes the specified Pong message. Does not implicitly {@link fh.Pong.verify|verify} messages.
         * @param message Pong message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.Pong.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Pong message, length delimited. Does not implicitly {@link fh.Pong.verify|verify} messages.
         * @param message Pong message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.Pong.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Pong message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.Pong & fh.Pong.$Shape} Pong
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.Pong & fh.Pong.$Shape;

        /**
         * Decodes a Pong message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.Pong & fh.Pong.$Shape} Pong
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.Pong & fh.Pong.$Shape;

        /**
         * Verifies a Pong message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Pong message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Pong
         */
        static fromObject(object: { [k: string]: any }): fh.Pong;

        /**
         * Creates a plain object from a Pong message. Also converts values to other types if specified.
         * @param message Pong
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.Pong, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Pong to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Pong
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Pong {

        /** Properties of a Pong. */
        interface $Properties {

            /** Pong clientTimestamp */
            clientTimestamp?: (number|Long|null);

            /** Pong serverTimestamp */
            serverTimestamp?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Pong. */
        type $Shape = fh.Pong.$Properties;
    }

    /**
     * Properties of an ErrorFrame.
     * @deprecated Use fh.ErrorFrame.$Properties instead.
     */
    interface IErrorFrame extends fh.ErrorFrame.$Properties {
    }

    /** Represents an ErrorFrame. */
    class ErrorFrame {

        /**
         * Constructs a new ErrorFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ErrorFrame.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ErrorFrame code. */
        code: string;

        /** ErrorFrame message. */
        message: string;

        /** ErrorFrame fatal. */
        fatal: boolean;

        /** ErrorFrame reference. */
        reference: string;

        /**
         * Creates a new ErrorFrame instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ErrorFrame instance
         */
        static create(properties: fh.ErrorFrame.$Shape): fh.ErrorFrame & fh.ErrorFrame.$Shape;
        static create(properties?: fh.ErrorFrame.$Properties): fh.ErrorFrame;

        /**
         * Encodes the specified ErrorFrame message. Does not implicitly {@link fh.ErrorFrame.verify|verify} messages.
         * @param message ErrorFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ErrorFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ErrorFrame message, length delimited. Does not implicitly {@link fh.ErrorFrame.verify|verify} messages.
         * @param message ErrorFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ErrorFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes an ErrorFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ErrorFrame & fh.ErrorFrame.$Shape} ErrorFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ErrorFrame & fh.ErrorFrame.$Shape;

        /**
         * Decodes an ErrorFrame message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ErrorFrame & fh.ErrorFrame.$Shape} ErrorFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ErrorFrame & fh.ErrorFrame.$Shape;

        /**
         * Verifies an ErrorFrame message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates an ErrorFrame message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ErrorFrame
         */
        static fromObject(object: { [k: string]: any }): fh.ErrorFrame;

        /**
         * Creates a plain object from an ErrorFrame message. Also converts values to other types if specified.
         * @param message ErrorFrame
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ErrorFrame, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ErrorFrame to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ErrorFrame
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ErrorFrame {

        /** Properties of an ErrorFrame. */
        interface $Properties {

            /** ErrorFrame code */
            code?: (string|null);

            /** ErrorFrame message */
            message?: (string|null);

            /** ErrorFrame fatal */
            fatal?: (boolean|null);

            /** ErrorFrame reference */
            reference?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of an ErrorFrame. */
        type $Shape = fh.ErrorFrame.$Properties;
    }

    /**
     * Properties of a PresenceUpdate.
     * @deprecated Use fh.PresenceUpdate.$Properties instead.
     */
    interface IPresenceUpdate extends fh.PresenceUpdate.$Properties {
    }

    /** Represents a PresenceUpdate. */
    class PresenceUpdate {

        /**
         * Constructs a new PresenceUpdate.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.PresenceUpdate.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PresenceUpdate accountId. */
        accountId: Uint8Array;

        /** PresenceUpdate isOnline. */
        isOnline: boolean;

        /** PresenceUpdate lastSeen. */
        lastSeen?: (number|Long|null);

        /** PresenceUpdate customStatusText. */
        customStatusText?: (string|null);

        /** PresenceUpdate customStatusEmoji. */
        customStatusEmoji?: (string|null);

        /** PresenceUpdate customStatusExpiresAt. */
        customStatusExpiresAt?: (number|Long|null);

        /**
         * Creates a new PresenceUpdate instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PresenceUpdate instance
         */
        static create(properties: fh.PresenceUpdate.$Shape): fh.PresenceUpdate & fh.PresenceUpdate.$Shape;
        static create(properties?: fh.PresenceUpdate.$Properties): fh.PresenceUpdate;

        /**
         * Encodes the specified PresenceUpdate message. Does not implicitly {@link fh.PresenceUpdate.verify|verify} messages.
         * @param message PresenceUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.PresenceUpdate.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PresenceUpdate message, length delimited. Does not implicitly {@link fh.PresenceUpdate.verify|verify} messages.
         * @param message PresenceUpdate message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.PresenceUpdate.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PresenceUpdate message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.PresenceUpdate & fh.PresenceUpdate.$Shape} PresenceUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.PresenceUpdate & fh.PresenceUpdate.$Shape;

        /**
         * Decodes a PresenceUpdate message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.PresenceUpdate & fh.PresenceUpdate.$Shape} PresenceUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.PresenceUpdate & fh.PresenceUpdate.$Shape;

        /**
         * Verifies a PresenceUpdate message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PresenceUpdate message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PresenceUpdate
         */
        static fromObject(object: { [k: string]: any }): fh.PresenceUpdate;

        /**
         * Creates a plain object from a PresenceUpdate message. Also converts values to other types if specified.
         * @param message PresenceUpdate
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.PresenceUpdate, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PresenceUpdate to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PresenceUpdate
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PresenceUpdate {

        /** Properties of a PresenceUpdate. */
        interface $Properties {

            /** PresenceUpdate accountId */
            accountId?: (Uint8Array|null);

            /** PresenceUpdate isOnline */
            isOnline?: (boolean|null);

            /** PresenceUpdate lastSeen */
            lastSeen?: (number|Long|null);

            /** PresenceUpdate customStatusText */
            customStatusText?: (string|null);

            /** PresenceUpdate customStatusEmoji */
            customStatusEmoji?: (string|null);

            /** PresenceUpdate customStatusExpiresAt */
            customStatusExpiresAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PresenceUpdate. */
        type $Shape = fh.PresenceUpdate.$Properties;
    }

    /**
     * Properties of a BotMessageDelivery.
     * @deprecated Use fh.BotMessageDelivery.$Properties instead.
     */
    interface IBotMessageDelivery extends fh.BotMessageDelivery.$Properties {
    }

    /** Represents a BotMessageDelivery. */
    class BotMessageDelivery {

        /**
         * Constructs a new BotMessageDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.BotMessageDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** BotMessageDelivery messageId. */
        messageId: string;

        /** BotMessageDelivery botId. */
        botId: Uint8Array;

        /** BotMessageDelivery accountId. */
        accountId: Uint8Array;

        /** BotMessageDelivery text. */
        text: string;

        /** BotMessageDelivery replyToMessageId. */
        replyToMessageId?: (string|null);

        /** BotMessageDelivery createdAt. */
        createdAt: (number|Long);

        /** BotMessageDelivery replyMarkup. */
        replyMarkup?: (string|null);

        /**
         * Creates a new BotMessageDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BotMessageDelivery instance
         */
        static create(properties: fh.BotMessageDelivery.$Shape): fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape;
        static create(properties?: fh.BotMessageDelivery.$Properties): fh.BotMessageDelivery;

        /**
         * Encodes the specified BotMessageDelivery message. Does not implicitly {@link fh.BotMessageDelivery.verify|verify} messages.
         * @param message BotMessageDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.BotMessageDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BotMessageDelivery message, length delimited. Does not implicitly {@link fh.BotMessageDelivery.verify|verify} messages.
         * @param message BotMessageDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.BotMessageDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BotMessageDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape} BotMessageDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape;

        /**
         * Decodes a BotMessageDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape} BotMessageDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape;

        /**
         * Verifies a BotMessageDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BotMessageDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BotMessageDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.BotMessageDelivery;

        /**
         * Creates a plain object from a BotMessageDelivery message. Also converts values to other types if specified.
         * @param message BotMessageDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.BotMessageDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BotMessageDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for BotMessageDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace BotMessageDelivery {

        /** Properties of a BotMessageDelivery. */
        interface $Properties {

            /** BotMessageDelivery messageId */
            messageId?: (string|null);

            /** BotMessageDelivery botId */
            botId?: (Uint8Array|null);

            /** BotMessageDelivery accountId */
            accountId?: (Uint8Array|null);

            /** BotMessageDelivery text */
            text?: (string|null);

            /** BotMessageDelivery replyToMessageId */
            replyToMessageId?: (string|null);

            /** BotMessageDelivery createdAt */
            createdAt?: (number|Long|null);

            /** BotMessageDelivery replyMarkup */
            replyMarkup?: (string|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a BotMessageDelivery. */
        type $Shape = fh.BotMessageDelivery.$Properties;
    }

    /**
     * Properties of a ChannelPostDelivery.
     * @deprecated Use fh.ChannelPostDelivery.$Properties instead.
     */
    interface IChannelPostDelivery extends fh.ChannelPostDelivery.$Properties {
    }

    /** Represents a ChannelPostDelivery. */
    class ChannelPostDelivery {

        /**
         * Constructs a new ChannelPostDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ChannelPostDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ChannelPostDelivery postId. */
        postId: string;

        /** ChannelPostDelivery channelId. */
        channelId: Uint8Array;

        /** ChannelPostDelivery authorType. */
        authorType: string;

        /** ChannelPostDelivery authorId. */
        authorId: Uint8Array;

        /** ChannelPostDelivery text. */
        text: string;

        /** ChannelPostDelivery attachmentIds. */
        attachmentIds: string[];

        /** ChannelPostDelivery replyToPostId. */
        replyToPostId?: (string|null);

        /** ChannelPostDelivery createdAt. */
        createdAt: (number|Long);

        /**
         * Creates a new ChannelPostDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ChannelPostDelivery instance
         */
        static create(properties: fh.ChannelPostDelivery.$Shape): fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape;
        static create(properties?: fh.ChannelPostDelivery.$Properties): fh.ChannelPostDelivery;

        /**
         * Encodes the specified ChannelPostDelivery message. Does not implicitly {@link fh.ChannelPostDelivery.verify|verify} messages.
         * @param message ChannelPostDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ChannelPostDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ChannelPostDelivery message, length delimited. Does not implicitly {@link fh.ChannelPostDelivery.verify|verify} messages.
         * @param message ChannelPostDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ChannelPostDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ChannelPostDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape} ChannelPostDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape;

        /**
         * Decodes a ChannelPostDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape} ChannelPostDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape;

        /**
         * Verifies a ChannelPostDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ChannelPostDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ChannelPostDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.ChannelPostDelivery;

        /**
         * Creates a plain object from a ChannelPostDelivery message. Also converts values to other types if specified.
         * @param message ChannelPostDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ChannelPostDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ChannelPostDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ChannelPostDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ChannelPostDelivery {

        /** Properties of a ChannelPostDelivery. */
        interface $Properties {

            /** ChannelPostDelivery postId */
            postId?: (string|null);

            /** ChannelPostDelivery channelId */
            channelId?: (Uint8Array|null);

            /** ChannelPostDelivery authorType */
            authorType?: (string|null);

            /** ChannelPostDelivery authorId */
            authorId?: (Uint8Array|null);

            /** ChannelPostDelivery text */
            text?: (string|null);

            /** ChannelPostDelivery attachmentIds */
            attachmentIds?: (string[]|null);

            /** ChannelPostDelivery replyToPostId */
            replyToPostId?: (string|null);

            /** ChannelPostDelivery createdAt */
            createdAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ChannelPostDelivery. */
        type $Shape = fh.ChannelPostDelivery.$Properties;
    }

    /**
     * Properties of a TypingFrame.
     * @deprecated Use fh.TypingFrame.$Properties instead.
     */
    interface ITypingFrame extends fh.TypingFrame.$Properties {
    }

    /** Represents a TypingFrame. */
    class TypingFrame {

        /**
         * Constructs a new TypingFrame.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.TypingFrame.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** TypingFrame conversationId. */
        conversationId: Uint8Array;

        /**
         * Creates a new TypingFrame instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TypingFrame instance
         */
        static create(properties: fh.TypingFrame.$Shape): fh.TypingFrame & fh.TypingFrame.$Shape;
        static create(properties?: fh.TypingFrame.$Properties): fh.TypingFrame;

        /**
         * Encodes the specified TypingFrame message. Does not implicitly {@link fh.TypingFrame.verify|verify} messages.
         * @param message TypingFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.TypingFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TypingFrame message, length delimited. Does not implicitly {@link fh.TypingFrame.verify|verify} messages.
         * @param message TypingFrame message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.TypingFrame.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TypingFrame message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.TypingFrame & fh.TypingFrame.$Shape} TypingFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.TypingFrame & fh.TypingFrame.$Shape;

        /**
         * Decodes a TypingFrame message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.TypingFrame & fh.TypingFrame.$Shape} TypingFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.TypingFrame & fh.TypingFrame.$Shape;

        /**
         * Verifies a TypingFrame message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TypingFrame message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TypingFrame
         */
        static fromObject(object: { [k: string]: any }): fh.TypingFrame;

        /**
         * Creates a plain object from a TypingFrame message. Also converts values to other types if specified.
         * @param message TypingFrame
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.TypingFrame, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TypingFrame to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for TypingFrame
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace TypingFrame {

        /** Properties of a TypingFrame. */
        interface $Properties {

            /** TypingFrame conversationId */
            conversationId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a TypingFrame. */
        type $Shape = fh.TypingFrame.$Properties;
    }

    /**
     * Properties of a TypingDelivery.
     * @deprecated Use fh.TypingDelivery.$Properties instead.
     */
    interface ITypingDelivery extends fh.TypingDelivery.$Properties {
    }

    /** Represents a TypingDelivery. */
    class TypingDelivery {

        /**
         * Constructs a new TypingDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.TypingDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** TypingDelivery conversationId. */
        conversationId: Uint8Array;

        /** TypingDelivery accountId. */
        accountId: Uint8Array;

        /**
         * Creates a new TypingDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns TypingDelivery instance
         */
        static create(properties: fh.TypingDelivery.$Shape): fh.TypingDelivery & fh.TypingDelivery.$Shape;
        static create(properties?: fh.TypingDelivery.$Properties): fh.TypingDelivery;

        /**
         * Encodes the specified TypingDelivery message. Does not implicitly {@link fh.TypingDelivery.verify|verify} messages.
         * @param message TypingDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.TypingDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified TypingDelivery message, length delimited. Does not implicitly {@link fh.TypingDelivery.verify|verify} messages.
         * @param message TypingDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.TypingDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a TypingDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.TypingDelivery & fh.TypingDelivery.$Shape} TypingDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.TypingDelivery & fh.TypingDelivery.$Shape;

        /**
         * Decodes a TypingDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.TypingDelivery & fh.TypingDelivery.$Shape} TypingDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.TypingDelivery & fh.TypingDelivery.$Shape;

        /**
         * Verifies a TypingDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a TypingDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns TypingDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.TypingDelivery;

        /**
         * Creates a plain object from a TypingDelivery message. Also converts values to other types if specified.
         * @param message TypingDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.TypingDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this TypingDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for TypingDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace TypingDelivery {

        /** Properties of a TypingDelivery. */
        interface $Properties {

            /** TypingDelivery conversationId */
            conversationId?: (Uint8Array|null);

            /** TypingDelivery accountId */
            accountId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a TypingDelivery. */
        type $Shape = fh.TypingDelivery.$Properties;
    }

    /**
     * Properties of a ReadReceiptDelivery.
     * @deprecated Use fh.ReadReceiptDelivery.$Properties instead.
     */
    interface IReadReceiptDelivery extends fh.ReadReceiptDelivery.$Properties {
    }

    /** Represents a ReadReceiptDelivery. */
    class ReadReceiptDelivery {

        /**
         * Constructs a new ReadReceiptDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ReadReceiptDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ReadReceiptDelivery conversationId. */
        conversationId: Uint8Array;

        /** ReadReceiptDelivery accountId. */
        accountId: Uint8Array;

        /** ReadReceiptDelivery lastReadAt. */
        lastReadAt: (number|Long);

        /**
         * Creates a new ReadReceiptDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ReadReceiptDelivery instance
         */
        static create(properties: fh.ReadReceiptDelivery.$Shape): fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape;
        static create(properties?: fh.ReadReceiptDelivery.$Properties): fh.ReadReceiptDelivery;

        /**
         * Encodes the specified ReadReceiptDelivery message. Does not implicitly {@link fh.ReadReceiptDelivery.verify|verify} messages.
         * @param message ReadReceiptDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ReadReceiptDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ReadReceiptDelivery message, length delimited. Does not implicitly {@link fh.ReadReceiptDelivery.verify|verify} messages.
         * @param message ReadReceiptDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ReadReceiptDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ReadReceiptDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape} ReadReceiptDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape;

        /**
         * Decodes a ReadReceiptDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape} ReadReceiptDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape;

        /**
         * Verifies a ReadReceiptDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ReadReceiptDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ReadReceiptDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.ReadReceiptDelivery;

        /**
         * Creates a plain object from a ReadReceiptDelivery message. Also converts values to other types if specified.
         * @param message ReadReceiptDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ReadReceiptDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ReadReceiptDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ReadReceiptDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ReadReceiptDelivery {

        /** Properties of a ReadReceiptDelivery. */
        interface $Properties {

            /** ReadReceiptDelivery conversationId */
            conversationId?: (Uint8Array|null);

            /** ReadReceiptDelivery accountId */
            accountId?: (Uint8Array|null);

            /** ReadReceiptDelivery lastReadAt */
            lastReadAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ReadReceiptDelivery. */
        type $Shape = fh.ReadReceiptDelivery.$Properties;
    }

    /**
     * Properties of a ConversationUpdatedDelivery.
     * @deprecated Use fh.ConversationUpdatedDelivery.$Properties instead.
     */
    interface IConversationUpdatedDelivery extends fh.ConversationUpdatedDelivery.$Properties {
    }

    /** Represents a ConversationUpdatedDelivery. */
    class ConversationUpdatedDelivery {

        /**
         * Constructs a new ConversationUpdatedDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ConversationUpdatedDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ConversationUpdatedDelivery conversationId. */
        conversationId: Uint8Array;

        /** ConversationUpdatedDelivery title. */
        title?: (string|null);

        /** ConversationUpdatedDelivery description. */
        description?: (string|null);

        /** ConversationUpdatedDelivery isPublic. */
        isPublic?: (boolean|null);

        /** ConversationUpdatedDelivery membersChanged. */
        membersChanged: boolean;

        /**
         * Creates a new ConversationUpdatedDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ConversationUpdatedDelivery instance
         */
        static create(properties: fh.ConversationUpdatedDelivery.$Shape): fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape;
        static create(properties?: fh.ConversationUpdatedDelivery.$Properties): fh.ConversationUpdatedDelivery;

        /**
         * Encodes the specified ConversationUpdatedDelivery message. Does not implicitly {@link fh.ConversationUpdatedDelivery.verify|verify} messages.
         * @param message ConversationUpdatedDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ConversationUpdatedDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ConversationUpdatedDelivery message, length delimited. Does not implicitly {@link fh.ConversationUpdatedDelivery.verify|verify} messages.
         * @param message ConversationUpdatedDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ConversationUpdatedDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ConversationUpdatedDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape} ConversationUpdatedDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape;

        /**
         * Decodes a ConversationUpdatedDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape} ConversationUpdatedDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape;

        /**
         * Verifies a ConversationUpdatedDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ConversationUpdatedDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ConversationUpdatedDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.ConversationUpdatedDelivery;

        /**
         * Creates a plain object from a ConversationUpdatedDelivery message. Also converts values to other types if specified.
         * @param message ConversationUpdatedDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ConversationUpdatedDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ConversationUpdatedDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ConversationUpdatedDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ConversationUpdatedDelivery {

        /** Properties of a ConversationUpdatedDelivery. */
        interface $Properties {

            /** ConversationUpdatedDelivery conversationId */
            conversationId?: (Uint8Array|null);

            /** ConversationUpdatedDelivery title */
            title?: (string|null);

            /** ConversationUpdatedDelivery description */
            description?: (string|null);

            /** ConversationUpdatedDelivery isPublic */
            isPublic?: (boolean|null);

            /** ConversationUpdatedDelivery membersChanged */
            membersChanged?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ConversationUpdatedDelivery. */
        type $Shape = fh.ConversationUpdatedDelivery.$Properties;
    }

    /**
     * Properties of a HistoryRequest.
     * @deprecated Use fh.HistoryRequest.$Properties instead.
     */
    interface IHistoryRequest extends fh.HistoryRequest.$Properties {
    }

    /** Represents a HistoryRequest. */
    class HistoryRequest {

        /**
         * Constructs a new HistoryRequest.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.HistoryRequest.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** HistoryRequest targetDeviceNumber. */
        targetDeviceNumber: number;

        /** HistoryRequest conversationIds. */
        conversationIds: Uint8Array[];

        /**
         * Creates a new HistoryRequest instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HistoryRequest instance
         */
        static create(properties: fh.HistoryRequest.$Shape): fh.HistoryRequest & fh.HistoryRequest.$Shape;
        static create(properties?: fh.HistoryRequest.$Properties): fh.HistoryRequest;

        /**
         * Encodes the specified HistoryRequest message. Does not implicitly {@link fh.HistoryRequest.verify|verify} messages.
         * @param message HistoryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.HistoryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HistoryRequest message, length delimited. Does not implicitly {@link fh.HistoryRequest.verify|verify} messages.
         * @param message HistoryRequest message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.HistoryRequest.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HistoryRequest message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.HistoryRequest & fh.HistoryRequest.$Shape} HistoryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.HistoryRequest & fh.HistoryRequest.$Shape;

        /**
         * Decodes a HistoryRequest message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.HistoryRequest & fh.HistoryRequest.$Shape} HistoryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.HistoryRequest & fh.HistoryRequest.$Shape;

        /**
         * Verifies a HistoryRequest message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HistoryRequest message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HistoryRequest
         */
        static fromObject(object: { [k: string]: any }): fh.HistoryRequest;

        /**
         * Creates a plain object from a HistoryRequest message. Also converts values to other types if specified.
         * @param message HistoryRequest
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.HistoryRequest, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HistoryRequest to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for HistoryRequest
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace HistoryRequest {

        /** Properties of a HistoryRequest. */
        interface $Properties {

            /** HistoryRequest targetDeviceNumber */
            targetDeviceNumber?: (number|null);

            /** HistoryRequest conversationIds */
            conversationIds?: (Uint8Array[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a HistoryRequest. */
        type $Shape = fh.HistoryRequest.$Properties;
    }

    /**
     * Properties of a HistoryRequestRelay.
     * @deprecated Use fh.HistoryRequestRelay.$Properties instead.
     */
    interface IHistoryRequestRelay extends fh.HistoryRequestRelay.$Properties {
    }

    /** Represents a HistoryRequestRelay. */
    class HistoryRequestRelay {

        /**
         * Constructs a new HistoryRequestRelay.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.HistoryRequestRelay.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** HistoryRequestRelay fromDeviceNumber. */
        fromDeviceNumber: number;

        /** HistoryRequestRelay conversationIds. */
        conversationIds: Uint8Array[];

        /**
         * Creates a new HistoryRequestRelay instance using the specified properties.
         * @param [properties] Properties to set
         * @returns HistoryRequestRelay instance
         */
        static create(properties: fh.HistoryRequestRelay.$Shape): fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape;
        static create(properties?: fh.HistoryRequestRelay.$Properties): fh.HistoryRequestRelay;

        /**
         * Encodes the specified HistoryRequestRelay message. Does not implicitly {@link fh.HistoryRequestRelay.verify|verify} messages.
         * @param message HistoryRequestRelay message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.HistoryRequestRelay.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified HistoryRequestRelay message, length delimited. Does not implicitly {@link fh.HistoryRequestRelay.verify|verify} messages.
         * @param message HistoryRequestRelay message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.HistoryRequestRelay.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a HistoryRequestRelay message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape} HistoryRequestRelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape;

        /**
         * Decodes a HistoryRequestRelay message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape} HistoryRequestRelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape;

        /**
         * Verifies a HistoryRequestRelay message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a HistoryRequestRelay message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns HistoryRequestRelay
         */
        static fromObject(object: { [k: string]: any }): fh.HistoryRequestRelay;

        /**
         * Creates a plain object from a HistoryRequestRelay message. Also converts values to other types if specified.
         * @param message HistoryRequestRelay
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.HistoryRequestRelay, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this HistoryRequestRelay to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for HistoryRequestRelay
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace HistoryRequestRelay {

        /** Properties of a HistoryRequestRelay. */
        interface $Properties {

            /** HistoryRequestRelay fromDeviceNumber */
            fromDeviceNumber?: (number|null);

            /** HistoryRequestRelay conversationIds */
            conversationIds?: (Uint8Array[]|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a HistoryRequestRelay. */
        type $Shape = fh.HistoryRequestRelay.$Properties;
    }

    /**
     * Properties of a Nudge.
     * @deprecated Use fh.Nudge.$Properties instead.
     */
    interface INudge extends fh.Nudge.$Properties {
    }

    /** Represents a Nudge. */
    class Nudge {

        /**
         * Constructs a new Nudge.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.Nudge.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** Nudge conversationId. */
        conversationId: Uint8Array;

        /** Nudge targetAccountId. */
        targetAccountId: Uint8Array;

        /**
         * Creates a new Nudge instance using the specified properties.
         * @param [properties] Properties to set
         * @returns Nudge instance
         */
        static create(properties: fh.Nudge.$Shape): fh.Nudge & fh.Nudge.$Shape;
        static create(properties?: fh.Nudge.$Properties): fh.Nudge;

        /**
         * Encodes the specified Nudge message. Does not implicitly {@link fh.Nudge.verify|verify} messages.
         * @param message Nudge message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.Nudge.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified Nudge message, length delimited. Does not implicitly {@link fh.Nudge.verify|verify} messages.
         * @param message Nudge message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.Nudge.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a Nudge message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.Nudge & fh.Nudge.$Shape} Nudge
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.Nudge & fh.Nudge.$Shape;

        /**
         * Decodes a Nudge message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.Nudge & fh.Nudge.$Shape} Nudge
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.Nudge & fh.Nudge.$Shape;

        /**
         * Verifies a Nudge message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a Nudge message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns Nudge
         */
        static fromObject(object: { [k: string]: any }): fh.Nudge;

        /**
         * Creates a plain object from a Nudge message. Also converts values to other types if specified.
         * @param message Nudge
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.Nudge, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this Nudge to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for Nudge
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace Nudge {

        /** Properties of a Nudge. */
        interface $Properties {

            /** Nudge conversationId */
            conversationId?: (Uint8Array|null);

            /** Nudge targetAccountId */
            targetAccountId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a Nudge. */
        type $Shape = fh.Nudge.$Properties;
    }

    /**
     * Properties of a NudgeDelivery.
     * @deprecated Use fh.NudgeDelivery.$Properties instead.
     */
    interface INudgeDelivery extends fh.NudgeDelivery.$Properties {
    }

    /** Represents a NudgeDelivery. */
    class NudgeDelivery {

        /**
         * Constructs a new NudgeDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.NudgeDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** NudgeDelivery conversationId. */
        conversationId: Uint8Array;

        /** NudgeDelivery fromAccountId. */
        fromAccountId: Uint8Array;

        /**
         * Creates a new NudgeDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns NudgeDelivery instance
         */
        static create(properties: fh.NudgeDelivery.$Shape): fh.NudgeDelivery & fh.NudgeDelivery.$Shape;
        static create(properties?: fh.NudgeDelivery.$Properties): fh.NudgeDelivery;

        /**
         * Encodes the specified NudgeDelivery message. Does not implicitly {@link fh.NudgeDelivery.verify|verify} messages.
         * @param message NudgeDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.NudgeDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified NudgeDelivery message, length delimited. Does not implicitly {@link fh.NudgeDelivery.verify|verify} messages.
         * @param message NudgeDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.NudgeDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NudgeDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.NudgeDelivery & fh.NudgeDelivery.$Shape} NudgeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.NudgeDelivery & fh.NudgeDelivery.$Shape;

        /**
         * Decodes a NudgeDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.NudgeDelivery & fh.NudgeDelivery.$Shape} NudgeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.NudgeDelivery & fh.NudgeDelivery.$Shape;

        /**
         * Verifies a NudgeDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a NudgeDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns NudgeDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.NudgeDelivery;

        /**
         * Creates a plain object from a NudgeDelivery message. Also converts values to other types if specified.
         * @param message NudgeDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.NudgeDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this NudgeDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for NudgeDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace NudgeDelivery {

        /** Properties of a NudgeDelivery. */
        interface $Properties {

            /** NudgeDelivery conversationId */
            conversationId?: (Uint8Array|null);

            /** NudgeDelivery fromAccountId */
            fromAccountId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a NudgeDelivery. */
        type $Shape = fh.NudgeDelivery.$Properties;
    }

    /**
     * Properties of a NudgeResult.
     * @deprecated Use fh.NudgeResult.$Properties instead.
     */
    interface INudgeResult extends fh.NudgeResult.$Properties {
    }

    /** Represents a NudgeResult. */
    class NudgeResult {

        /**
         * Constructs a new NudgeResult.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.NudgeResult.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** NudgeResult delivered. */
        delivered: boolean;

        /**
         * Creates a new NudgeResult instance using the specified properties.
         * @param [properties] Properties to set
         * @returns NudgeResult instance
         */
        static create(properties: fh.NudgeResult.$Shape): fh.NudgeResult & fh.NudgeResult.$Shape;
        static create(properties?: fh.NudgeResult.$Properties): fh.NudgeResult;

        /**
         * Encodes the specified NudgeResult message. Does not implicitly {@link fh.NudgeResult.verify|verify} messages.
         * @param message NudgeResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.NudgeResult.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified NudgeResult message, length delimited. Does not implicitly {@link fh.NudgeResult.verify|verify} messages.
         * @param message NudgeResult message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.NudgeResult.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a NudgeResult message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.NudgeResult & fh.NudgeResult.$Shape} NudgeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.NudgeResult & fh.NudgeResult.$Shape;

        /**
         * Decodes a NudgeResult message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.NudgeResult & fh.NudgeResult.$Shape} NudgeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.NudgeResult & fh.NudgeResult.$Shape;

        /**
         * Verifies a NudgeResult message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a NudgeResult message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns NudgeResult
         */
        static fromObject(object: { [k: string]: any }): fh.NudgeResult;

        /**
         * Creates a plain object from a NudgeResult message. Also converts values to other types if specified.
         * @param message NudgeResult
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.NudgeResult, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this NudgeResult to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for NudgeResult
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace NudgeResult {

        /** Properties of a NudgeResult. */
        interface $Properties {

            /** NudgeResult delivered */
            delivered?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a NudgeResult. */
        type $Shape = fh.NudgeResult.$Properties;
    }

    /**
     * Properties of a ConversationExpiredDelivery.
     * @deprecated Use fh.ConversationExpiredDelivery.$Properties instead.
     */
    interface IConversationExpiredDelivery extends fh.ConversationExpiredDelivery.$Properties {
    }

    /** Represents a ConversationExpiredDelivery. */
    class ConversationExpiredDelivery {

        /**
         * Constructs a new ConversationExpiredDelivery.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ConversationExpiredDelivery.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ConversationExpiredDelivery conversationId. */
        conversationId: Uint8Array;

        /**
         * Creates a new ConversationExpiredDelivery instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ConversationExpiredDelivery instance
         */
        static create(properties: fh.ConversationExpiredDelivery.$Shape): fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape;
        static create(properties?: fh.ConversationExpiredDelivery.$Properties): fh.ConversationExpiredDelivery;

        /**
         * Encodes the specified ConversationExpiredDelivery message. Does not implicitly {@link fh.ConversationExpiredDelivery.verify|verify} messages.
         * @param message ConversationExpiredDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ConversationExpiredDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ConversationExpiredDelivery message, length delimited. Does not implicitly {@link fh.ConversationExpiredDelivery.verify|verify} messages.
         * @param message ConversationExpiredDelivery message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ConversationExpiredDelivery.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ConversationExpiredDelivery message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape} ConversationExpiredDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape;

        /**
         * Decodes a ConversationExpiredDelivery message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape} ConversationExpiredDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape;

        /**
         * Verifies a ConversationExpiredDelivery message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ConversationExpiredDelivery message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ConversationExpiredDelivery
         */
        static fromObject(object: { [k: string]: any }): fh.ConversationExpiredDelivery;

        /**
         * Creates a plain object from a ConversationExpiredDelivery message. Also converts values to other types if specified.
         * @param message ConversationExpiredDelivery
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ConversationExpiredDelivery, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ConversationExpiredDelivery to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ConversationExpiredDelivery
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ConversationExpiredDelivery {

        /** Properties of a ConversationExpiredDelivery. */
        interface $Properties {

            /** ConversationExpiredDelivery conversationId */
            conversationId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ConversationExpiredDelivery. */
        type $Shape = fh.ConversationExpiredDelivery.$Properties;
    }

    /**
     * Properties of a ScheduledEnvelopeCreated.
     * @deprecated Use fh.ScheduledEnvelopeCreated.$Properties instead.
     */
    interface IScheduledEnvelopeCreated extends fh.ScheduledEnvelopeCreated.$Properties {
    }

    /** Represents a ScheduledEnvelopeCreated. */
    class ScheduledEnvelopeCreated {

        /**
         * Constructs a new ScheduledEnvelopeCreated.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ScheduledEnvelopeCreated.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ScheduledEnvelopeCreated envelopeId. */
        envelopeId: Uint8Array;

        /** ScheduledEnvelopeCreated conversationId. */
        conversationId: Uint8Array;

        /** ScheduledEnvelopeCreated sendAt. */
        sendAt: (number|Long);

        /**
         * Creates a new ScheduledEnvelopeCreated instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ScheduledEnvelopeCreated instance
         */
        static create(properties: fh.ScheduledEnvelopeCreated.$Shape): fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape;
        static create(properties?: fh.ScheduledEnvelopeCreated.$Properties): fh.ScheduledEnvelopeCreated;

        /**
         * Encodes the specified ScheduledEnvelopeCreated message. Does not implicitly {@link fh.ScheduledEnvelopeCreated.verify|verify} messages.
         * @param message ScheduledEnvelopeCreated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ScheduledEnvelopeCreated.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ScheduledEnvelopeCreated message, length delimited. Does not implicitly {@link fh.ScheduledEnvelopeCreated.verify|verify} messages.
         * @param message ScheduledEnvelopeCreated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ScheduledEnvelopeCreated.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ScheduledEnvelopeCreated message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape} ScheduledEnvelopeCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape;

        /**
         * Decodes a ScheduledEnvelopeCreated message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape} ScheduledEnvelopeCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape;

        /**
         * Verifies a ScheduledEnvelopeCreated message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ScheduledEnvelopeCreated message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ScheduledEnvelopeCreated
         */
        static fromObject(object: { [k: string]: any }): fh.ScheduledEnvelopeCreated;

        /**
         * Creates a plain object from a ScheduledEnvelopeCreated message. Also converts values to other types if specified.
         * @param message ScheduledEnvelopeCreated
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ScheduledEnvelopeCreated, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ScheduledEnvelopeCreated to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ScheduledEnvelopeCreated
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ScheduledEnvelopeCreated {

        /** Properties of a ScheduledEnvelopeCreated. */
        interface $Properties {

            /** ScheduledEnvelopeCreated envelopeId */
            envelopeId?: (Uint8Array|null);

            /** ScheduledEnvelopeCreated conversationId */
            conversationId?: (Uint8Array|null);

            /** ScheduledEnvelopeCreated sendAt */
            sendAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ScheduledEnvelopeCreated. */
        type $Shape = fh.ScheduledEnvelopeCreated.$Properties;
    }

    /**
     * Properties of a ScheduledEnvelopeCancelled.
     * @deprecated Use fh.ScheduledEnvelopeCancelled.$Properties instead.
     */
    interface IScheduledEnvelopeCancelled extends fh.ScheduledEnvelopeCancelled.$Properties {
    }

    /** Represents a ScheduledEnvelopeCancelled. */
    class ScheduledEnvelopeCancelled {

        /**
         * Constructs a new ScheduledEnvelopeCancelled.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.ScheduledEnvelopeCancelled.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** ScheduledEnvelopeCancelled envelopeId. */
        envelopeId: Uint8Array;

        /**
         * Creates a new ScheduledEnvelopeCancelled instance using the specified properties.
         * @param [properties] Properties to set
         * @returns ScheduledEnvelopeCancelled instance
         */
        static create(properties: fh.ScheduledEnvelopeCancelled.$Shape): fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape;
        static create(properties?: fh.ScheduledEnvelopeCancelled.$Properties): fh.ScheduledEnvelopeCancelled;

        /**
         * Encodes the specified ScheduledEnvelopeCancelled message. Does not implicitly {@link fh.ScheduledEnvelopeCancelled.verify|verify} messages.
         * @param message ScheduledEnvelopeCancelled message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.ScheduledEnvelopeCancelled.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified ScheduledEnvelopeCancelled message, length delimited. Does not implicitly {@link fh.ScheduledEnvelopeCancelled.verify|verify} messages.
         * @param message ScheduledEnvelopeCancelled message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.ScheduledEnvelopeCancelled.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a ScheduledEnvelopeCancelled message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape} ScheduledEnvelopeCancelled
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape;

        /**
         * Decodes a ScheduledEnvelopeCancelled message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape} ScheduledEnvelopeCancelled
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape;

        /**
         * Verifies a ScheduledEnvelopeCancelled message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a ScheduledEnvelopeCancelled message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns ScheduledEnvelopeCancelled
         */
        static fromObject(object: { [k: string]: any }): fh.ScheduledEnvelopeCancelled;

        /**
         * Creates a plain object from a ScheduledEnvelopeCancelled message. Also converts values to other types if specified.
         * @param message ScheduledEnvelopeCancelled
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.ScheduledEnvelopeCancelled, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this ScheduledEnvelopeCancelled to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for ScheduledEnvelopeCancelled
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace ScheduledEnvelopeCancelled {

        /** Properties of a ScheduledEnvelopeCancelled. */
        interface $Properties {

            /** ScheduledEnvelopeCancelled envelopeId */
            envelopeId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a ScheduledEnvelopeCancelled. */
        type $Shape = fh.ScheduledEnvelopeCancelled.$Properties;
    }

    /**
     * Properties of a FoldersUpdated.
     * @deprecated Use fh.FoldersUpdated.$Properties instead.
     */
    interface IFoldersUpdated extends fh.FoldersUpdated.$Properties {
    }

    /** Represents a FoldersUpdated. */
    class FoldersUpdated {

        /**
         * Constructs a new FoldersUpdated.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.FoldersUpdated.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** FoldersUpdated accountId. */
        accountId: Uint8Array;

        /**
         * Creates a new FoldersUpdated instance using the specified properties.
         * @param [properties] Properties to set
         * @returns FoldersUpdated instance
         */
        static create(properties: fh.FoldersUpdated.$Shape): fh.FoldersUpdated & fh.FoldersUpdated.$Shape;
        static create(properties?: fh.FoldersUpdated.$Properties): fh.FoldersUpdated;

        /**
         * Encodes the specified FoldersUpdated message. Does not implicitly {@link fh.FoldersUpdated.verify|verify} messages.
         * @param message FoldersUpdated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.FoldersUpdated.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified FoldersUpdated message, length delimited. Does not implicitly {@link fh.FoldersUpdated.verify|verify} messages.
         * @param message FoldersUpdated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.FoldersUpdated.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a FoldersUpdated message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.FoldersUpdated & fh.FoldersUpdated.$Shape} FoldersUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.FoldersUpdated & fh.FoldersUpdated.$Shape;

        /**
         * Decodes a FoldersUpdated message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.FoldersUpdated & fh.FoldersUpdated.$Shape} FoldersUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.FoldersUpdated & fh.FoldersUpdated.$Shape;

        /**
         * Verifies a FoldersUpdated message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a FoldersUpdated message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns FoldersUpdated
         */
        static fromObject(object: { [k: string]: any }): fh.FoldersUpdated;

        /**
         * Creates a plain object from a FoldersUpdated message. Also converts values to other types if specified.
         * @param message FoldersUpdated
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.FoldersUpdated, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this FoldersUpdated to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for FoldersUpdated
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace FoldersUpdated {

        /** Properties of a FoldersUpdated. */
        interface $Properties {

            /** FoldersUpdated accountId */
            accountId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a FoldersUpdated. */
        type $Shape = fh.FoldersUpdated.$Properties;
    }

    /** CallSignalKind enum. */
    enum CallSignalKind {

        /** CALL_SIGNAL_UNSPECIFIED value */
        CALL_SIGNAL_UNSPECIFIED = 0,

        /** CALL_SIGNAL_OFFER value */
        CALL_SIGNAL_OFFER = 1,

        /** CALL_SIGNAL_ANSWER value */
        CALL_SIGNAL_ANSWER = 2,

        /** CALL_SIGNAL_ICE value */
        CALL_SIGNAL_ICE = 3,

        /** CALL_SIGNAL_HANGUP value */
        CALL_SIGNAL_HANGUP = 4,

        /** CALL_SIGNAL_REJECT value */
        CALL_SIGNAL_REJECT = 5,

        /** CALL_SIGNAL_UNAVAILABLE value */
        CALL_SIGNAL_UNAVAILABLE = 6
    }

    /**
     * Properties of a CallSignal.
     * @deprecated Use fh.CallSignal.$Properties instead.
     */
    interface ICallSignal extends fh.CallSignal.$Properties {
    }

    /** Represents a CallSignal. */
    class CallSignal {

        /**
         * Constructs a new CallSignal.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.CallSignal.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** CallSignal conversationId. */
        conversationId: Uint8Array;

        /** CallSignal peerAccountId. */
        peerAccountId: Uint8Array;

        /** CallSignal peerDeviceNumber. */
        peerDeviceNumber: number;

        /** CallSignal kind. */
        kind: fh.CallSignalKind;

        /** CallSignal payload. */
        payload: Uint8Array;

        /**
         * Creates a new CallSignal instance using the specified properties.
         * @param [properties] Properties to set
         * @returns CallSignal instance
         */
        static create(properties: fh.CallSignal.$Shape): fh.CallSignal & fh.CallSignal.$Shape;
        static create(properties?: fh.CallSignal.$Properties): fh.CallSignal;

        /**
         * Encodes the specified CallSignal message. Does not implicitly {@link fh.CallSignal.verify|verify} messages.
         * @param message CallSignal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.CallSignal.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified CallSignal message, length delimited. Does not implicitly {@link fh.CallSignal.verify|verify} messages.
         * @param message CallSignal message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.CallSignal.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a CallSignal message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.CallSignal & fh.CallSignal.$Shape} CallSignal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.CallSignal & fh.CallSignal.$Shape;

        /**
         * Decodes a CallSignal message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.CallSignal & fh.CallSignal.$Shape} CallSignal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.CallSignal & fh.CallSignal.$Shape;

        /**
         * Verifies a CallSignal message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a CallSignal message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns CallSignal
         */
        static fromObject(object: { [k: string]: any }): fh.CallSignal;

        /**
         * Creates a plain object from a CallSignal message. Also converts values to other types if specified.
         * @param message CallSignal
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.CallSignal, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this CallSignal to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for CallSignal
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace CallSignal {

        /** Properties of a CallSignal. */
        interface $Properties {

            /** CallSignal conversationId */
            conversationId?: (Uint8Array|null);

            /** CallSignal peerAccountId */
            peerAccountId?: (Uint8Array|null);

            /** CallSignal peerDeviceNumber */
            peerDeviceNumber?: (number|null);

            /** CallSignal kind */
            kind?: (fh.CallSignalKind|null);

            /** CallSignal payload */
            payload?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a CallSignal. */
        type $Shape = fh.CallSignal.$Properties;
    }

    /**
     * Properties of a BotMessageEdited.
     * @deprecated Use fh.BotMessageEdited.$Properties instead.
     */
    interface IBotMessageEdited extends fh.BotMessageEdited.$Properties {
    }

    /** Represents a BotMessageEdited. */
    class BotMessageEdited {

        /**
         * Constructs a new BotMessageEdited.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.BotMessageEdited.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** BotMessageEdited messageId. */
        messageId: string;

        /** BotMessageEdited text. */
        text: string;

        /** BotMessageEdited replyMarkup. */
        replyMarkup?: (string|null);

        /** BotMessageEdited editedAt. */
        editedAt: (number|Long);

        /**
         * Creates a new BotMessageEdited instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BotMessageEdited instance
         */
        static create(properties: fh.BotMessageEdited.$Shape): fh.BotMessageEdited & fh.BotMessageEdited.$Shape;
        static create(properties?: fh.BotMessageEdited.$Properties): fh.BotMessageEdited;

        /**
         * Encodes the specified BotMessageEdited message. Does not implicitly {@link fh.BotMessageEdited.verify|verify} messages.
         * @param message BotMessageEdited message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.BotMessageEdited.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BotMessageEdited message, length delimited. Does not implicitly {@link fh.BotMessageEdited.verify|verify} messages.
         * @param message BotMessageEdited message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.BotMessageEdited.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BotMessageEdited message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.BotMessageEdited & fh.BotMessageEdited.$Shape} BotMessageEdited
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.BotMessageEdited & fh.BotMessageEdited.$Shape;

        /**
         * Decodes a BotMessageEdited message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.BotMessageEdited & fh.BotMessageEdited.$Shape} BotMessageEdited
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.BotMessageEdited & fh.BotMessageEdited.$Shape;

        /**
         * Verifies a BotMessageEdited message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BotMessageEdited message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BotMessageEdited
         */
        static fromObject(object: { [k: string]: any }): fh.BotMessageEdited;

        /**
         * Creates a plain object from a BotMessageEdited message. Also converts values to other types if specified.
         * @param message BotMessageEdited
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.BotMessageEdited, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BotMessageEdited to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for BotMessageEdited
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace BotMessageEdited {

        /** Properties of a BotMessageEdited. */
        interface $Properties {

            /** BotMessageEdited messageId */
            messageId?: (string|null);

            /** BotMessageEdited text */
            text?: (string|null);

            /** BotMessageEdited replyMarkup */
            replyMarkup?: (string|null);

            /** BotMessageEdited editedAt */
            editedAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a BotMessageEdited. */
        type $Shape = fh.BotMessageEdited.$Properties;
    }

    /**
     * Properties of a BotMessageDeleted.
     * @deprecated Use fh.BotMessageDeleted.$Properties instead.
     */
    interface IBotMessageDeleted extends fh.BotMessageDeleted.$Properties {
    }

    /** Represents a BotMessageDeleted. */
    class BotMessageDeleted {

        /**
         * Constructs a new BotMessageDeleted.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.BotMessageDeleted.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** BotMessageDeleted messageId. */
        messageId: string;

        /** BotMessageDeleted deletedAt. */
        deletedAt: (number|Long);

        /**
         * Creates a new BotMessageDeleted instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BotMessageDeleted instance
         */
        static create(properties: fh.BotMessageDeleted.$Shape): fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape;
        static create(properties?: fh.BotMessageDeleted.$Properties): fh.BotMessageDeleted;

        /**
         * Encodes the specified BotMessageDeleted message. Does not implicitly {@link fh.BotMessageDeleted.verify|verify} messages.
         * @param message BotMessageDeleted message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.BotMessageDeleted.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BotMessageDeleted message, length delimited. Does not implicitly {@link fh.BotMessageDeleted.verify|verify} messages.
         * @param message BotMessageDeleted message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.BotMessageDeleted.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BotMessageDeleted message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape} BotMessageDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape;

        /**
         * Decodes a BotMessageDeleted message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape} BotMessageDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape;

        /**
         * Verifies a BotMessageDeleted message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BotMessageDeleted message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BotMessageDeleted
         */
        static fromObject(object: { [k: string]: any }): fh.BotMessageDeleted;

        /**
         * Creates a plain object from a BotMessageDeleted message. Also converts values to other types if specified.
         * @param message BotMessageDeleted
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.BotMessageDeleted, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BotMessageDeleted to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for BotMessageDeleted
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace BotMessageDeleted {

        /** Properties of a BotMessageDeleted. */
        interface $Properties {

            /** BotMessageDeleted messageId */
            messageId?: (string|null);

            /** BotMessageDeleted deletedAt */
            deletedAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a BotMessageDeleted. */
        type $Shape = fh.BotMessageDeleted.$Properties;
    }

    /**
     * Properties of a BotCallbackAnswered.
     * @deprecated Use fh.BotCallbackAnswered.$Properties instead.
     */
    interface IBotCallbackAnswered extends fh.BotCallbackAnswered.$Properties {
    }

    /** Represents a BotCallbackAnswered. */
    class BotCallbackAnswered {

        /**
         * Constructs a new BotCallbackAnswered.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.BotCallbackAnswered.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** BotCallbackAnswered callbackQueryId. */
        callbackQueryId: string;

        /** BotCallbackAnswered text. */
        text?: (string|null);

        /** BotCallbackAnswered messageId. */
        messageId?: (string|null);

        /** BotCallbackAnswered showAlert. */
        showAlert: boolean;

        /**
         * Creates a new BotCallbackAnswered instance using the specified properties.
         * @param [properties] Properties to set
         * @returns BotCallbackAnswered instance
         */
        static create(properties: fh.BotCallbackAnswered.$Shape): fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape;
        static create(properties?: fh.BotCallbackAnswered.$Properties): fh.BotCallbackAnswered;

        /**
         * Encodes the specified BotCallbackAnswered message. Does not implicitly {@link fh.BotCallbackAnswered.verify|verify} messages.
         * @param message BotCallbackAnswered message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.BotCallbackAnswered.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified BotCallbackAnswered message, length delimited. Does not implicitly {@link fh.BotCallbackAnswered.verify|verify} messages.
         * @param message BotCallbackAnswered message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.BotCallbackAnswered.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a BotCallbackAnswered message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape} BotCallbackAnswered
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape;

        /**
         * Decodes a BotCallbackAnswered message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape} BotCallbackAnswered
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape;

        /**
         * Verifies a BotCallbackAnswered message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a BotCallbackAnswered message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns BotCallbackAnswered
         */
        static fromObject(object: { [k: string]: any }): fh.BotCallbackAnswered;

        /**
         * Creates a plain object from a BotCallbackAnswered message. Also converts values to other types if specified.
         * @param message BotCallbackAnswered
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.BotCallbackAnswered, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this BotCallbackAnswered to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for BotCallbackAnswered
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace BotCallbackAnswered {

        /** Properties of a BotCallbackAnswered. */
        interface $Properties {

            /** BotCallbackAnswered callbackQueryId */
            callbackQueryId?: (string|null);

            /** BotCallbackAnswered text */
            text?: (string|null);

            /** BotCallbackAnswered messageId */
            messageId?: (string|null);

            /** BotCallbackAnswered showAlert */
            showAlert?: (boolean|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a BotCallbackAnswered. */
        type $Shape = fh.BotCallbackAnswered.$Properties;
    }

    /**
     * Properties of a PollUpdated.
     * @deprecated Use fh.PollUpdated.$Properties instead.
     */
    interface IPollUpdated extends fh.PollUpdated.$Properties {
    }

    /** Represents a PollUpdated. */
    class PollUpdated {

        /**
         * Constructs a new PollUpdated.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.PollUpdated.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PollUpdated pollId. */
        pollId: string;

        /** PollUpdated conversationId. */
        conversationId: Uint8Array;

        /** PollUpdated counts. */
        counts: fh.PollOptionCount.$Properties[];

        /** PollUpdated totalVoters. */
        totalVoters: (number|Long);

        /** PollUpdated closedAt. */
        closedAt?: (number|Long|null);

        /** PollUpdated correctOptionId. */
        correctOptionId?: (string|null);

        /** PollUpdated extraOptions. */
        extraOptions: fh.PollExtraOption.$Properties[];

        /** PollUpdated deletedOptionIds. */
        deletedOptionIds: string[];

        /** PollUpdated revision. */
        revision: (number|Long);

        /**
         * Creates a new PollUpdated instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PollUpdated instance
         */
        static create(properties: fh.PollUpdated.$Shape): fh.PollUpdated & fh.PollUpdated.$Shape;
        static create(properties?: fh.PollUpdated.$Properties): fh.PollUpdated;

        /**
         * Encodes the specified PollUpdated message. Does not implicitly {@link fh.PollUpdated.verify|verify} messages.
         * @param message PollUpdated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.PollUpdated.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PollUpdated message, length delimited. Does not implicitly {@link fh.PollUpdated.verify|verify} messages.
         * @param message PollUpdated message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.PollUpdated.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PollUpdated message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.PollUpdated & fh.PollUpdated.$Shape} PollUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.PollUpdated & fh.PollUpdated.$Shape;

        /**
         * Decodes a PollUpdated message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.PollUpdated & fh.PollUpdated.$Shape} PollUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.PollUpdated & fh.PollUpdated.$Shape;

        /**
         * Verifies a PollUpdated message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PollUpdated message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PollUpdated
         */
        static fromObject(object: { [k: string]: any }): fh.PollUpdated;

        /**
         * Creates a plain object from a PollUpdated message. Also converts values to other types if specified.
         * @param message PollUpdated
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.PollUpdated, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PollUpdated to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PollUpdated
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PollUpdated {

        /** Properties of a PollUpdated. */
        interface $Properties {

            /** PollUpdated pollId */
            pollId?: (string|null);

            /** PollUpdated conversationId */
            conversationId?: (Uint8Array|null);

            /** PollUpdated counts */
            counts?: (fh.PollOptionCount.$Properties[]|null);

            /** PollUpdated totalVoters */
            totalVoters?: (number|Long|null);

            /** PollUpdated closedAt */
            closedAt?: (number|Long|null);

            /** PollUpdated correctOptionId */
            correctOptionId?: (string|null);

            /** PollUpdated extraOptions */
            extraOptions?: (fh.PollExtraOption.$Properties[]|null);

            /** PollUpdated deletedOptionIds */
            deletedOptionIds?: (string[]|null);

            /** PollUpdated revision */
            revision?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PollUpdated. */
        type $Shape = fh.PollUpdated.$Properties;
    }

    /**
     * Properties of a PollExtraOption.
     * @deprecated Use fh.PollExtraOption.$Properties instead.
     */
    interface IPollExtraOption extends fh.PollExtraOption.$Properties {
    }

    /** Represents a PollExtraOption. */
    class PollExtraOption {

        /**
         * Constructs a new PollExtraOption.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.PollExtraOption.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PollExtraOption optionId. */
        optionId: string;

        /** PollExtraOption encryptedMeta. */
        encryptedMeta: Uint8Array;

        /** PollExtraOption proposedByAccountId. */
        proposedByAccountId?: (string|null);

        /** PollExtraOption proposedByDeviceNumber. */
        proposedByDeviceNumber?: (number|null);

        /** PollExtraOption createdAt. */
        createdAt: (number|Long);

        /**
         * Creates a new PollExtraOption instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PollExtraOption instance
         */
        static create(properties: fh.PollExtraOption.$Shape): fh.PollExtraOption & fh.PollExtraOption.$Shape;
        static create(properties?: fh.PollExtraOption.$Properties): fh.PollExtraOption;

        /**
         * Encodes the specified PollExtraOption message. Does not implicitly {@link fh.PollExtraOption.verify|verify} messages.
         * @param message PollExtraOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.PollExtraOption.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PollExtraOption message, length delimited. Does not implicitly {@link fh.PollExtraOption.verify|verify} messages.
         * @param message PollExtraOption message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.PollExtraOption.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PollExtraOption message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.PollExtraOption & fh.PollExtraOption.$Shape} PollExtraOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.PollExtraOption & fh.PollExtraOption.$Shape;

        /**
         * Decodes a PollExtraOption message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.PollExtraOption & fh.PollExtraOption.$Shape} PollExtraOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.PollExtraOption & fh.PollExtraOption.$Shape;

        /**
         * Verifies a PollExtraOption message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PollExtraOption message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PollExtraOption
         */
        static fromObject(object: { [k: string]: any }): fh.PollExtraOption;

        /**
         * Creates a plain object from a PollExtraOption message. Also converts values to other types if specified.
         * @param message PollExtraOption
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.PollExtraOption, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PollExtraOption to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PollExtraOption
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PollExtraOption {

        /** Properties of a PollExtraOption. */
        interface $Properties {

            /** PollExtraOption optionId */
            optionId?: (string|null);

            /** PollExtraOption encryptedMeta */
            encryptedMeta?: (Uint8Array|null);

            /** PollExtraOption proposedByAccountId */
            proposedByAccountId?: (string|null);

            /** PollExtraOption proposedByDeviceNumber */
            proposedByDeviceNumber?: (number|null);

            /** PollExtraOption createdAt */
            createdAt?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PollExtraOption. */
        type $Shape = fh.PollExtraOption.$Properties;
    }

    /**
     * Properties of a PollOptionCount.
     * @deprecated Use fh.PollOptionCount.$Properties instead.
     */
    interface IPollOptionCount extends fh.PollOptionCount.$Properties {
    }

    /** Represents a PollOptionCount. */
    class PollOptionCount {

        /**
         * Constructs a new PollOptionCount.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.PollOptionCount.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PollOptionCount optionId. */
        optionId: string;

        /** PollOptionCount count. */
        count: (number|Long);

        /**
         * Creates a new PollOptionCount instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PollOptionCount instance
         */
        static create(properties: fh.PollOptionCount.$Shape): fh.PollOptionCount & fh.PollOptionCount.$Shape;
        static create(properties?: fh.PollOptionCount.$Properties): fh.PollOptionCount;

        /**
         * Encodes the specified PollOptionCount message. Does not implicitly {@link fh.PollOptionCount.verify|verify} messages.
         * @param message PollOptionCount message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.PollOptionCount.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PollOptionCount message, length delimited. Does not implicitly {@link fh.PollOptionCount.verify|verify} messages.
         * @param message PollOptionCount message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.PollOptionCount.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PollOptionCount message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.PollOptionCount & fh.PollOptionCount.$Shape} PollOptionCount
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.PollOptionCount & fh.PollOptionCount.$Shape;

        /**
         * Decodes a PollOptionCount message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.PollOptionCount & fh.PollOptionCount.$Shape} PollOptionCount
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.PollOptionCount & fh.PollOptionCount.$Shape;

        /**
         * Verifies a PollOptionCount message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PollOptionCount message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PollOptionCount
         */
        static fromObject(object: { [k: string]: any }): fh.PollOptionCount;

        /**
         * Creates a plain object from a PollOptionCount message. Also converts values to other types if specified.
         * @param message PollOptionCount
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.PollOptionCount, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PollOptionCount to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PollOptionCount
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PollOptionCount {

        /** Properties of a PollOptionCount. */
        interface $Properties {

            /** PollOptionCount optionId */
            optionId?: (string|null);

            /** PollOptionCount count */
            count?: (number|Long|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PollOptionCount. */
        type $Shape = fh.PollOptionCount.$Properties;
    }

    /**
     * Properties of a PollDeleted.
     * @deprecated Use fh.PollDeleted.$Properties instead.
     */
    interface IPollDeleted extends fh.PollDeleted.$Properties {
    }

    /** Represents a PollDeleted. */
    class PollDeleted {

        /**
         * Constructs a new PollDeleted.
         * @param [properties] Properties to set
         */
        constructor(properties?: fh.PollDeleted.$Properties);

        /** Unknown fields preserved while decoding when enabled */
        $unknowns?: Uint8Array[];

        /** PollDeleted pollId. */
        pollId: string;

        /** PollDeleted conversationId. */
        conversationId: Uint8Array;

        /**
         * Creates a new PollDeleted instance using the specified properties.
         * @param [properties] Properties to set
         * @returns PollDeleted instance
         */
        static create(properties: fh.PollDeleted.$Shape): fh.PollDeleted & fh.PollDeleted.$Shape;
        static create(properties?: fh.PollDeleted.$Properties): fh.PollDeleted;

        /**
         * Encodes the specified PollDeleted message. Does not implicitly {@link fh.PollDeleted.verify|verify} messages.
         * @param message PollDeleted message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encode(message: fh.PollDeleted.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Encodes the specified PollDeleted message, length delimited. Does not implicitly {@link fh.PollDeleted.verify|verify} messages.
         * @param message PollDeleted message or plain object to encode
         * @param [writer] Writer to encode to
         * @returns Writer
         */
        static encodeDelimited(message: fh.PollDeleted.$Properties, writer?: $protobuf.Writer): $protobuf.Writer;

        /**
         * Decodes a PollDeleted message from the specified reader or buffer.
         * @param reader Reader or buffer to decode from
         * @param [length] Message length if known beforehand
         * @returns {fh.PollDeleted & fh.PollDeleted.$Shape} PollDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decode(reader: ($protobuf.Reader|Uint8Array), length?: number): fh.PollDeleted & fh.PollDeleted.$Shape;

        /**
         * Decodes a PollDeleted message from the specified reader or buffer, length delimited.
         * @param reader Reader or buffer to decode from
         * @returns {fh.PollDeleted & fh.PollDeleted.$Shape} PollDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        static decodeDelimited(reader: ($protobuf.Reader|Uint8Array)): fh.PollDeleted & fh.PollDeleted.$Shape;

        /**
         * Verifies a PollDeleted message.
         * @param message Plain object to verify
         * @returns `null` if valid, otherwise the reason why it is not
         */
        static verify(message: { [k: string]: any }): (string|null);

        /**
         * Creates a PollDeleted message from a plain object. Also converts values to their respective internal types.
         * @param object Plain object
         * @returns PollDeleted
         */
        static fromObject(object: { [k: string]: any }): fh.PollDeleted;

        /**
         * Creates a plain object from a PollDeleted message. Also converts values to other types if specified.
         * @param message PollDeleted
         * @param [options] Conversion options
         * @returns Plain object
         */
        static toObject(message: fh.PollDeleted, options?: $protobuf.IConversionOptions): { [k: string]: any };

        /**
         * Converts this PollDeleted to JSON.
         * @returns JSON object
         */
        toJSON(): { [k: string]: any };

        /**
         * Gets the type url for PollDeleted
         * @param [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns The type url
         */
        static getTypeUrl(prefix?: string): string;
    }

    namespace PollDeleted {

        /** Properties of a PollDeleted. */
        interface $Properties {

            /** PollDeleted pollId */
            pollId?: (string|null);

            /** PollDeleted conversationId */
            conversationId?: (Uint8Array|null);

            /** Unknown fields preserved while decoding when enabled */
            $unknowns?: Uint8Array[];
        }

        /** Shape of a PollDeleted. */
        type $Shape = fh.PollDeleted.$Properties;
    }
}
