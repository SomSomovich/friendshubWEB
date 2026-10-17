/*eslint-disable block-scoped-var, id-length, no-control-regex, no-magic-numbers, no-mixed-operators, no-prototype-builtins, no-redeclare, no-shadow, no-var, sort-vars, default-case, jsdoc/require-param*/
import $protobuf from "protobufjs/minimal.js";

// Common aliases
const $Reader = $protobuf.Reader, $Writer = $protobuf.Writer, $util = $protobuf.util;
const $Object = $util.global.Object, $undefined = $util.global.undefined, $Error = $util.global.Error, $RangeError = $util.global.RangeError, $TypeError = $util.global.TypeError, $Number = $util.global.Number, $Boolean = $util.global.Boolean, $parseInt = $util.global.parseInt, $String = $util.global.String, $Array = $util.global.Array, $BigInt = $util.global.BigInt;

// Exported root namespace
const $root = $protobuf.roots["default"] || ($protobuf.roots["default"] = {});

export const fh = $root.fh = (() => {

    /**
     * Namespace fh.
     * @exports fh
     * @namespace
     */
    const fh = {};

    fh.ProtocolVersion = (function() {

        /**
         * Properties of a ProtocolVersion.
         * @typedef {Object} fh.ProtocolVersion.$Properties
         * @property {number|null} [major] ProtocolVersion major
         * @property {number|null} [minor] ProtocolVersion minor
         * @property {number|null} [patch] ProtocolVersion patch
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ProtocolVersion.
         * @memberof fh
         * @interface IProtocolVersion
         * @augments fh.ProtocolVersion.$Properties
         * @deprecated Use fh.ProtocolVersion.$Properties instead.
         */

        /**
         * Shape of a ProtocolVersion.
         * @typedef {fh.ProtocolVersion.$Properties} fh.ProtocolVersion.$Shape
         */

        /**
         * Constructs a new ProtocolVersion.
         * @memberof fh
         * @classdesc Represents a ProtocolVersion.
         * @constructor
         * @param {fh.ProtocolVersion.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ProtocolVersion = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ProtocolVersion major.
         * @member {number} major
         * @memberof fh.ProtocolVersion
         * @instance
         */
        ProtocolVersion.prototype.major = 0;

        /**
         * ProtocolVersion minor.
         * @member {number} minor
         * @memberof fh.ProtocolVersion
         * @instance
         */
        ProtocolVersion.prototype.minor = 0;

        /**
         * ProtocolVersion patch.
         * @member {number} patch
         * @memberof fh.ProtocolVersion
         * @instance
         */
        ProtocolVersion.prototype.patch = 0;

        /**
         * Creates a new ProtocolVersion instance using the specified properties.
         * @function create
         * @memberof fh.ProtocolVersion
         * @static
         * @param {fh.ProtocolVersion.$Properties=} [properties] Properties to set
         * @returns {fh.ProtocolVersion} ProtocolVersion instance
         * @type {{
         *   (properties: fh.ProtocolVersion.$Shape): fh.ProtocolVersion & fh.ProtocolVersion.$Shape;
         *   (properties?: fh.ProtocolVersion.$Properties): fh.ProtocolVersion;
         * }}
         */
        ProtocolVersion.create = function(properties) {
            return new ProtocolVersion(properties);
        };

        /**
         * Encodes the specified ProtocolVersion message. Does not implicitly {@link fh.ProtocolVersion.verify|verify} messages.
         * @function encode
         * @memberof fh.ProtocolVersion
         * @static
         * @param {fh.ProtocolVersion.$Properties} message ProtocolVersion message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProtocolVersion.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.major != null && $Object.hasOwnProperty.call(message, "major") && message.major !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.major);
            if (message.minor != null && $Object.hasOwnProperty.call(message, "minor") && message.minor !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.minor);
            if (message.patch != null && $Object.hasOwnProperty.call(message, "patch") && message.patch !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.patch);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ProtocolVersion message, length delimited. Does not implicitly {@link fh.ProtocolVersion.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ProtocolVersion
         * @static
         * @param {fh.ProtocolVersion.$Properties} message ProtocolVersion message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ProtocolVersion.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ProtocolVersion message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ProtocolVersion
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ProtocolVersion & fh.ProtocolVersion.$Shape} ProtocolVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProtocolVersion.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ProtocolVersion();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.major = value;
                        else
                            delete message.major;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.minor = value;
                        else
                            delete message.minor;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.patch = value;
                        else
                            delete message.patch;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ProtocolVersion message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ProtocolVersion
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ProtocolVersion & fh.ProtocolVersion.$Shape} ProtocolVersion
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ProtocolVersion.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ProtocolVersion message.
         * @function verify
         * @memberof fh.ProtocolVersion
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ProtocolVersion.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.major != null && $Object.hasOwnProperty.call(message, "major"))
                if (!$util.isInteger(message.major))
                    return "major: integer expected";
            if (message.minor != null && $Object.hasOwnProperty.call(message, "minor"))
                if (!$util.isInteger(message.minor))
                    return "minor: integer expected";
            if (message.patch != null && $Object.hasOwnProperty.call(message, "patch"))
                if (!$util.isInteger(message.patch))
                    return "patch: integer expected";
            return null;
        };

        /**
         * Creates a ProtocolVersion message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ProtocolVersion
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ProtocolVersion} ProtocolVersion
         */
        ProtocolVersion.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ProtocolVersion)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ProtocolVersion: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ProtocolVersion();
            if (object.major != null)
                if ($Number(object.major) !== 0)
                    message.major = object.major >>> 0;
            if (object.minor != null)
                if ($Number(object.minor) !== 0)
                    message.minor = object.minor >>> 0;
            if (object.patch != null)
                if ($Number(object.patch) !== 0)
                    message.patch = object.patch >>> 0;
            return message;
        };

        /**
         * Creates a plain object from a ProtocolVersion message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ProtocolVersion
         * @static
         * @param {fh.ProtocolVersion} message ProtocolVersion
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ProtocolVersion.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.major = 0;
                object.minor = 0;
                object.patch = 0;
            }
            if (message.major != null && $Object.hasOwnProperty.call(message, "major"))
                object.major = message.major;
            if (message.minor != null && $Object.hasOwnProperty.call(message, "minor"))
                object.minor = message.minor;
            if (message.patch != null && $Object.hasOwnProperty.call(message, "patch"))
                object.patch = message.patch;
            return object;
        };

        /**
         * Converts this ProtocolVersion to JSON.
         * @function toJSON
         * @memberof fh.ProtocolVersion
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ProtocolVersion.prototype.toJSON = function() {
            return ProtocolVersion.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ProtocolVersion
         * @function getTypeUrl
         * @memberof fh.ProtocolVersion
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ProtocolVersion.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ProtocolVersion";
        };

        return ProtocolVersion;
    })();

    fh.Envelope = (function() {

        /**
         * Properties of an Envelope.
         * @typedef {Object} fh.Envelope.$Properties
         * @property {Uint8Array|null} [envelopeId] Envelope envelopeId
         * @property {Uint8Array|null} [senderAccountId] Envelope senderAccountId
         * @property {number|null} [senderDeviceNumber] Envelope senderDeviceNumber
         * @property {Uint8Array|null} [recipientAccountId] Envelope recipientAccountId
         * @property {number|null} [recipientDeviceNumber] Envelope recipientDeviceNumber
         * @property {fh.EnvelopeType|null} [envelopeType] Envelope envelopeType
         * @property {boolean|null} [isPrekeyMessage] Envelope isPrekeyMessage
         * @property {Uint8Array|null} [ciphertext] Envelope ciphertext
         * @property {number|Long|null} [clientTimestamp] Envelope clientTimestamp
         * @property {Uint8Array|null} [conversationId] Envelope conversationId
         * @property {boolean|null} [senderIsBot] Envelope senderIsBot
         * @property {number|Long|null} [sendAt] Envelope sendAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an Envelope.
         * @memberof fh
         * @interface IEnvelope
         * @augments fh.Envelope.$Properties
         * @deprecated Use fh.Envelope.$Properties instead.
         */

        /**
         * Shape of an Envelope.
         * @typedef {fh.Envelope.$Properties} fh.Envelope.$Shape
         */

        /**
         * Constructs a new Envelope.
         * @memberof fh
         * @classdesc Represents an Envelope.
         * @constructor
         * @param {fh.Envelope.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Envelope = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Envelope envelopeId.
         * @member {Uint8Array} envelopeId
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.envelopeId = $util.newBuffer([]);

        /**
         * Envelope senderAccountId.
         * @member {Uint8Array} senderAccountId
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.senderAccountId = $util.newBuffer([]);

        /**
         * Envelope senderDeviceNumber.
         * @member {number} senderDeviceNumber
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.senderDeviceNumber = 0;

        /**
         * Envelope recipientAccountId.
         * @member {Uint8Array} recipientAccountId
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.recipientAccountId = $util.newBuffer([]);

        /**
         * Envelope recipientDeviceNumber.
         * @member {number} recipientDeviceNumber
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.recipientDeviceNumber = 0;

        /**
         * Envelope envelopeType.
         * @member {fh.EnvelopeType} envelopeType
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.envelopeType = 0;

        /**
         * Envelope isPrekeyMessage.
         * @member {boolean} isPrekeyMessage
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.isPrekeyMessage = false;

        /**
         * Envelope ciphertext.
         * @member {Uint8Array} ciphertext
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.ciphertext = $util.newBuffer([]);

        /**
         * Envelope clientTimestamp.
         * @member {number|Long} clientTimestamp
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.clientTimestamp = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Envelope conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.conversationId = $util.newBuffer([]);

        /**
         * Envelope senderIsBot.
         * @member {boolean} senderIsBot
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.senderIsBot = false;

        /**
         * Envelope sendAt.
         * @member {number|Long} sendAt
         * @memberof fh.Envelope
         * @instance
         */
        Envelope.prototype.sendAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new Envelope instance using the specified properties.
         * @function create
         * @memberof fh.Envelope
         * @static
         * @param {fh.Envelope.$Properties=} [properties] Properties to set
         * @returns {fh.Envelope} Envelope instance
         * @type {{
         *   (properties: fh.Envelope.$Shape): fh.Envelope & fh.Envelope.$Shape;
         *   (properties?: fh.Envelope.$Properties): fh.Envelope;
         * }}
         */
        Envelope.create = function(properties) {
            return new Envelope(properties);
        };

        /**
         * Encodes the specified Envelope message. Does not implicitly {@link fh.Envelope.verify|verify} messages.
         * @function encode
         * @memberof fh.Envelope
         * @static
         * @param {fh.Envelope.$Properties} message Envelope message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Envelope.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId") && message.envelopeId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.envelopeId);
            if (message.senderAccountId != null && $Object.hasOwnProperty.call(message, "senderAccountId") && message.senderAccountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.senderAccountId);
            if (message.senderDeviceNumber != null && $Object.hasOwnProperty.call(message, "senderDeviceNumber") && message.senderDeviceNumber !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.senderDeviceNumber);
            if (message.recipientAccountId != null && $Object.hasOwnProperty.call(message, "recipientAccountId") && message.recipientAccountId.length)
                writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.recipientAccountId);
            if (message.recipientDeviceNumber != null && $Object.hasOwnProperty.call(message, "recipientDeviceNumber") && message.recipientDeviceNumber !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.recipientDeviceNumber);
            if (message.envelopeType != null && $Object.hasOwnProperty.call(message, "envelopeType") && message.envelopeType !== 0)
                writer.uint32(/* id 6, wireType 0 =*/48).int32(message.envelopeType);
            if (message.isPrekeyMessage != null && $Object.hasOwnProperty.call(message, "isPrekeyMessage") && message.isPrekeyMessage !== false)
                writer.uint32(/* id 7, wireType 0 =*/56).bool(message.isPrekeyMessage);
            if (message.ciphertext != null && $Object.hasOwnProperty.call(message, "ciphertext") && message.ciphertext.length)
                writer.uint32(/* id 8, wireType 2 =*/66).bytes(message.ciphertext);
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp") && (typeof message.clientTimestamp === "object" ? message.clientTimestamp.low || message.clientTimestamp.high : message.clientTimestamp !== 0))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.clientTimestamp);
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 10, wireType 2 =*/82).bytes(message.conversationId);
            if (message.senderIsBot != null && $Object.hasOwnProperty.call(message, "senderIsBot") && message.senderIsBot !== false)
                writer.uint32(/* id 11, wireType 0 =*/88).bool(message.senderIsBot);
            if (message.sendAt != null && $Object.hasOwnProperty.call(message, "sendAt") && (typeof message.sendAt === "object" ? message.sendAt.low || message.sendAt.high : message.sendAt !== 0))
                writer.uint32(/* id 12, wireType 0 =*/96).int64(message.sendAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Envelope message, length delimited. Does not implicitly {@link fh.Envelope.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.Envelope
         * @static
         * @param {fh.Envelope.$Properties} message Envelope message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Envelope.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an Envelope message from the specified reader or buffer.
         * @function decode
         * @memberof fh.Envelope
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.Envelope & fh.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Envelope.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.Envelope();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.envelopeId = value;
                        else
                            delete message.envelopeId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.senderAccountId = value;
                        else
                            delete message.senderAccountId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.senderDeviceNumber = value;
                        else
                            delete message.senderDeviceNumber;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.recipientAccountId = value;
                        else
                            delete message.recipientAccountId;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.recipientDeviceNumber = value;
                        else
                            delete message.recipientDeviceNumber;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.envelopeType = value;
                        else
                            delete message.envelopeType;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isPrekeyMessage = value;
                        else
                            delete message.isPrekeyMessage;
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.ciphertext = value;
                        else
                            delete message.ciphertext;
                        continue;
                    }
                case 9: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.clientTimestamp = value;
                        else
                            delete message.clientTimestamp;
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 11: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.senderIsBot = value;
                        else
                            delete message.senderIsBot;
                        continue;
                    }
                case 12: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.sendAt = value;
                        else
                            delete message.sendAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an Envelope message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.Envelope
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.Envelope & fh.Envelope.$Shape} Envelope
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Envelope.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an Envelope message.
         * @function verify
         * @memberof fh.Envelope
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Envelope.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId"))
                if (!(message.envelopeId && typeof message.envelopeId.length === "number" || $util.isString(message.envelopeId)))
                    return "envelopeId: buffer expected";
            if (message.senderAccountId != null && $Object.hasOwnProperty.call(message, "senderAccountId"))
                if (!(message.senderAccountId && typeof message.senderAccountId.length === "number" || $util.isString(message.senderAccountId)))
                    return "senderAccountId: buffer expected";
            if (message.senderDeviceNumber != null && $Object.hasOwnProperty.call(message, "senderDeviceNumber"))
                if (!$util.isInteger(message.senderDeviceNumber))
                    return "senderDeviceNumber: integer expected";
            if (message.recipientAccountId != null && $Object.hasOwnProperty.call(message, "recipientAccountId"))
                if (!(message.recipientAccountId && typeof message.recipientAccountId.length === "number" || $util.isString(message.recipientAccountId)))
                    return "recipientAccountId: buffer expected";
            if (message.recipientDeviceNumber != null && $Object.hasOwnProperty.call(message, "recipientDeviceNumber"))
                if (!$util.isInteger(message.recipientDeviceNumber))
                    return "recipientDeviceNumber: integer expected";
            if (message.envelopeType != null && $Object.hasOwnProperty.call(message, "envelopeType"))
                if (typeof message.envelopeType !== "number" || (message.envelopeType | 0) !== message.envelopeType)
                    return "envelopeType: enum value expected";
            if (message.isPrekeyMessage != null && $Object.hasOwnProperty.call(message, "isPrekeyMessage"))
                if (typeof message.isPrekeyMessage !== "boolean")
                    return "isPrekeyMessage: boolean expected";
            if (message.ciphertext != null && $Object.hasOwnProperty.call(message, "ciphertext"))
                if (!(message.ciphertext && typeof message.ciphertext.length === "number" || $util.isString(message.ciphertext)))
                    return "ciphertext: buffer expected";
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp"))
                if (!$util.isInteger(message.clientTimestamp) && !(message.clientTimestamp && $util.isInteger(message.clientTimestamp.low) && $util.isInteger(message.clientTimestamp.high)))
                    return "clientTimestamp: integer|Long expected";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.senderIsBot != null && $Object.hasOwnProperty.call(message, "senderIsBot"))
                if (typeof message.senderIsBot !== "boolean")
                    return "senderIsBot: boolean expected";
            if (message.sendAt != null && $Object.hasOwnProperty.call(message, "sendAt"))
                if (!$util.isInteger(message.sendAt) && !(message.sendAt && $util.isInteger(message.sendAt.low) && $util.isInteger(message.sendAt.high)))
                    return "sendAt: integer|Long expected";
            return null;
        };

        /**
         * Creates an Envelope message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.Envelope
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.Envelope} Envelope
         */
        Envelope.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.Envelope)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.Envelope: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.Envelope();
            if (object.envelopeId != null)
                if (object.envelopeId.length)
                    if (typeof object.envelopeId === "string")
                        $util.base64.decode(object.envelopeId, message.envelopeId = $util.newBuffer($util.base64.length(object.envelopeId)), 0);
                    else if (object.envelopeId.length >= 0)
                        message.envelopeId = object.envelopeId;
            if (object.senderAccountId != null)
                if (object.senderAccountId.length)
                    if (typeof object.senderAccountId === "string")
                        $util.base64.decode(object.senderAccountId, message.senderAccountId = $util.newBuffer($util.base64.length(object.senderAccountId)), 0);
                    else if (object.senderAccountId.length >= 0)
                        message.senderAccountId = object.senderAccountId;
            if (object.senderDeviceNumber != null)
                if ($Number(object.senderDeviceNumber) !== 0)
                    message.senderDeviceNumber = object.senderDeviceNumber >>> 0;
            if (object.recipientAccountId != null)
                if (object.recipientAccountId.length)
                    if (typeof object.recipientAccountId === "string")
                        $util.base64.decode(object.recipientAccountId, message.recipientAccountId = $util.newBuffer($util.base64.length(object.recipientAccountId)), 0);
                    else if (object.recipientAccountId.length >= 0)
                        message.recipientAccountId = object.recipientAccountId;
            if (object.recipientDeviceNumber != null)
                if ($Number(object.recipientDeviceNumber) !== 0)
                    message.recipientDeviceNumber = object.recipientDeviceNumber >>> 0;
            if (object.envelopeType !== 0 && (typeof object.envelopeType !== "string" || $root.fh.EnvelopeType[object.envelopeType] !== 0))
                switch (object.envelopeType) {
                case "ENVELOPE_TYPE_UNSPECIFIED":
                case 0:
                    message.envelopeType = 0;
                    break;
                case "ENVELOPE_TYPE_MESSAGE":
                case 1:
                    message.envelopeType = 1;
                    break;
                case "ENVELOPE_TYPE_SYNC":
                case 2:
                    message.envelopeType = 2;
                    break;
                case "ENVELOPE_TYPE_SENDER_KEY":
                case 3:
                    message.envelopeType = 3;
                    break;
                case "ENVELOPE_TYPE_EDIT":
                case 4:
                    message.envelopeType = 4;
                    break;
                case "ENVELOPE_TYPE_DELETE":
                case 5:
                    message.envelopeType = 5;
                    break;
                case "ENVELOPE_TYPE_REACTION":
                case 6:
                    message.envelopeType = 6;
                    break;
                case "ENVELOPE_TYPE_READ_RECEIPT":
                case 7:
                    message.envelopeType = 7;
                    break;
                case "ENVELOPE_TYPE_TYPING":
                case 8:
                    message.envelopeType = 8;
                    break;
                case "ENVELOPE_TYPE_ATTACHMENT_KEY":
                case 9:
                    message.envelopeType = 9;
                    break;
                case "ENVELOPE_TYPE_CALL_OFFER":
                case 10:
                    message.envelopeType = 10;
                    break;
                case "ENVELOPE_TYPE_CALL_ANSWER":
                case 11:
                    message.envelopeType = 11;
                    break;
                case "ENVELOPE_TYPE_CALL_ICE":
                case 12:
                    message.envelopeType = 12;
                    break;
                case "ENVELOPE_TYPE_CALL_HANGUP":
                case 13:
                    message.envelopeType = 13;
                    break;
                case "ENVELOPE_TYPE_CALL_REJECT":
                case 14:
                    message.envelopeType = 14;
                    break;
                case "ENVELOPE_TYPE_BOT_MESSAGE":
                case 15:
                    message.envelopeType = 15;
                    break;
                default:
                    if (typeof object.envelopeType === "number" && (object.envelopeType | 0) === object.envelopeType)
                        message.envelopeType = object.envelopeType;
                }
            if (object.isPrekeyMessage != null)
                if (object.isPrekeyMessage)
                    message.isPrekeyMessage = $Boolean(object.isPrekeyMessage);
            if (object.ciphertext != null)
                if (object.ciphertext.length)
                    if (typeof object.ciphertext === "string")
                        $util.base64.decode(object.ciphertext, message.ciphertext = $util.newBuffer($util.base64.length(object.ciphertext)), 0);
                    else if (object.ciphertext.length >= 0)
                        message.ciphertext = object.ciphertext;
            if (object.clientTimestamp != null)
                if (typeof object.clientTimestamp === "object" ? object.clientTimestamp.low || object.clientTimestamp.high : $Number(object.clientTimestamp) !== 0)
                    if ($util.Long)
                        message.clientTimestamp = $util.Long.fromValue(object.clientTimestamp, false);
                    else if (typeof object.clientTimestamp === "string")
                        message.clientTimestamp = $parseInt(object.clientTimestamp, 10);
                    else if (typeof object.clientTimestamp === "number")
                        message.clientTimestamp = object.clientTimestamp;
                    else if (typeof object.clientTimestamp === "object")
                        message.clientTimestamp = new $util.LongBits(object.clientTimestamp.low >>> 0, object.clientTimestamp.high >>> 0).toNumber();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.senderIsBot != null)
                if (object.senderIsBot)
                    message.senderIsBot = $Boolean(object.senderIsBot);
            if (object.sendAt != null)
                if (typeof object.sendAt === "object" ? object.sendAt.low || object.sendAt.high : $Number(object.sendAt) !== 0)
                    if ($util.Long)
                        message.sendAt = $util.Long.fromValue(object.sendAt, false);
                    else if (typeof object.sendAt === "string")
                        message.sendAt = $parseInt(object.sendAt, 10);
                    else if (typeof object.sendAt === "number")
                        message.sendAt = object.sendAt;
                    else if (typeof object.sendAt === "object")
                        message.sendAt = new $util.LongBits(object.sendAt.low >>> 0, object.sendAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from an Envelope message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.Envelope
         * @static
         * @param {fh.Envelope} message Envelope
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Envelope.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.envelopeId = "";
                else {
                    object.envelopeId = [];
                    if (options.bytes !== $Array)
                        object.envelopeId = $util.newBuffer(object.envelopeId);
                }
                if (options.bytes === $String)
                    object.senderAccountId = "";
                else {
                    object.senderAccountId = [];
                    if (options.bytes !== $Array)
                        object.senderAccountId = $util.newBuffer(object.senderAccountId);
                }
                object.senderDeviceNumber = 0;
                if (options.bytes === $String)
                    object.recipientAccountId = "";
                else {
                    object.recipientAccountId = [];
                    if (options.bytes !== $Array)
                        object.recipientAccountId = $util.newBuffer(object.recipientAccountId);
                }
                object.recipientDeviceNumber = 0;
                object.envelopeType = options.enums === $String ? "ENVELOPE_TYPE_UNSPECIFIED" : 0;
                object.isPrekeyMessage = false;
                if (options.bytes === $String)
                    object.ciphertext = "";
                else {
                    object.ciphertext = [];
                    if (options.bytes !== $Array)
                        object.ciphertext = $util.newBuffer(object.ciphertext);
                }
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.clientTimestamp = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.clientTimestamp = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                object.senderIsBot = false;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.sendAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.sendAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId"))
                object.envelopeId = options.bytes === $String ? $util.base64.encode(message.envelopeId, 0, message.envelopeId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.envelopeId) : message.envelopeId;
            if (message.senderAccountId != null && $Object.hasOwnProperty.call(message, "senderAccountId"))
                object.senderAccountId = options.bytes === $String ? $util.base64.encode(message.senderAccountId, 0, message.senderAccountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.senderAccountId) : message.senderAccountId;
            if (message.senderDeviceNumber != null && $Object.hasOwnProperty.call(message, "senderDeviceNumber"))
                object.senderDeviceNumber = message.senderDeviceNumber;
            if (message.recipientAccountId != null && $Object.hasOwnProperty.call(message, "recipientAccountId"))
                object.recipientAccountId = options.bytes === $String ? $util.base64.encode(message.recipientAccountId, 0, message.recipientAccountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.recipientAccountId) : message.recipientAccountId;
            if (message.recipientDeviceNumber != null && $Object.hasOwnProperty.call(message, "recipientDeviceNumber"))
                object.recipientDeviceNumber = message.recipientDeviceNumber;
            if (message.envelopeType != null && $Object.hasOwnProperty.call(message, "envelopeType"))
                object.envelopeType = options.enums === $String ? $root.fh.EnvelopeType[message.envelopeType] === $undefined ? message.envelopeType : $root.fh.EnvelopeType[message.envelopeType] : message.envelopeType;
            if (message.isPrekeyMessage != null && $Object.hasOwnProperty.call(message, "isPrekeyMessage"))
                object.isPrekeyMessage = message.isPrekeyMessage;
            if (message.ciphertext != null && $Object.hasOwnProperty.call(message, "ciphertext"))
                object.ciphertext = options.bytes === $String ? $util.base64.encode(message.ciphertext, 0, message.ciphertext.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.ciphertext) : message.ciphertext;
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.clientTimestamp = typeof message.clientTimestamp === "number" ? $BigInt(message.clientTimestamp) : $util.Long.fromBits(message.clientTimestamp.low >>> 0, message.clientTimestamp.high >>> 0, false).toBigInt();
                else if (typeof message.clientTimestamp === "number")
                    object.clientTimestamp = options.longs === $String ? $String(message.clientTimestamp) : message.clientTimestamp;
                else
                    object.clientTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.clientTimestamp) : options.longs === $Number ? new $util.LongBits(message.clientTimestamp.low >>> 0, message.clientTimestamp.high >>> 0).toNumber() : message.clientTimestamp;
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.senderIsBot != null && $Object.hasOwnProperty.call(message, "senderIsBot"))
                object.senderIsBot = message.senderIsBot;
            if (message.sendAt != null && $Object.hasOwnProperty.call(message, "sendAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sendAt = typeof message.sendAt === "number" ? $BigInt(message.sendAt) : $util.Long.fromBits(message.sendAt.low >>> 0, message.sendAt.high >>> 0, false).toBigInt();
                else if (typeof message.sendAt === "number")
                    object.sendAt = options.longs === $String ? $String(message.sendAt) : message.sendAt;
                else
                    object.sendAt = options.longs === $String ? $util.Long.prototype.toString.call(message.sendAt) : options.longs === $Number ? new $util.LongBits(message.sendAt.low >>> 0, message.sendAt.high >>> 0).toNumber() : message.sendAt;
            return object;
        };

        /**
         * Converts this Envelope to JSON.
         * @function toJSON
         * @memberof fh.Envelope
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Envelope.prototype.toJSON = function() {
            return Envelope.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Envelope
         * @function getTypeUrl
         * @memberof fh.Envelope
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Envelope.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.Envelope";
        };

        return Envelope;
    })();

    /**
     * EnvelopeType enum.
     * @name fh.EnvelopeType
     * @enum {number}
     * @property {number} ENVELOPE_TYPE_UNSPECIFIED=0 ENVELOPE_TYPE_UNSPECIFIED value
     * @property {number} ENVELOPE_TYPE_MESSAGE=1 ENVELOPE_TYPE_MESSAGE value
     * @property {number} ENVELOPE_TYPE_SYNC=2 ENVELOPE_TYPE_SYNC value
     * @property {number} ENVELOPE_TYPE_SENDER_KEY=3 ENVELOPE_TYPE_SENDER_KEY value
     * @property {number} ENVELOPE_TYPE_EDIT=4 ENVELOPE_TYPE_EDIT value
     * @property {number} ENVELOPE_TYPE_DELETE=5 ENVELOPE_TYPE_DELETE value
     * @property {number} ENVELOPE_TYPE_REACTION=6 ENVELOPE_TYPE_REACTION value
     * @property {number} ENVELOPE_TYPE_READ_RECEIPT=7 ENVELOPE_TYPE_READ_RECEIPT value
     * @property {number} ENVELOPE_TYPE_TYPING=8 ENVELOPE_TYPE_TYPING value
     * @property {number} ENVELOPE_TYPE_ATTACHMENT_KEY=9 ENVELOPE_TYPE_ATTACHMENT_KEY value
     * @property {number} ENVELOPE_TYPE_CALL_OFFER=10 ENVELOPE_TYPE_CALL_OFFER value
     * @property {number} ENVELOPE_TYPE_CALL_ANSWER=11 ENVELOPE_TYPE_CALL_ANSWER value
     * @property {number} ENVELOPE_TYPE_CALL_ICE=12 ENVELOPE_TYPE_CALL_ICE value
     * @property {number} ENVELOPE_TYPE_CALL_HANGUP=13 ENVELOPE_TYPE_CALL_HANGUP value
     * @property {number} ENVELOPE_TYPE_CALL_REJECT=14 ENVELOPE_TYPE_CALL_REJECT value
     * @property {number} ENVELOPE_TYPE_BOT_MESSAGE=15 ENVELOPE_TYPE_BOT_MESSAGE value
     */
    fh.EnvelopeType = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "ENVELOPE_TYPE_UNSPECIFIED"] = 0;
        values[valuesById[1] = "ENVELOPE_TYPE_MESSAGE"] = 1;
        values[valuesById[2] = "ENVELOPE_TYPE_SYNC"] = 2;
        values[valuesById[3] = "ENVELOPE_TYPE_SENDER_KEY"] = 3;
        values[valuesById[4] = "ENVELOPE_TYPE_EDIT"] = 4;
        values[valuesById[5] = "ENVELOPE_TYPE_DELETE"] = 5;
        values[valuesById[6] = "ENVELOPE_TYPE_REACTION"] = 6;
        values[valuesById[7] = "ENVELOPE_TYPE_READ_RECEIPT"] = 7;
        values[valuesById[8] = "ENVELOPE_TYPE_TYPING"] = 8;
        values[valuesById[9] = "ENVELOPE_TYPE_ATTACHMENT_KEY"] = 9;
        values[valuesById[10] = "ENVELOPE_TYPE_CALL_OFFER"] = 10;
        values[valuesById[11] = "ENVELOPE_TYPE_CALL_ANSWER"] = 11;
        values[valuesById[12] = "ENVELOPE_TYPE_CALL_ICE"] = 12;
        values[valuesById[13] = "ENVELOPE_TYPE_CALL_HANGUP"] = 13;
        values[valuesById[14] = "ENVELOPE_TYPE_CALL_REJECT"] = 14;
        values[valuesById[15] = "ENVELOPE_TYPE_BOT_MESSAGE"] = 15;
        return values;
    })();

    fh.ClientFrame = (function() {

        /**
         * Properties of a ClientFrame.
         * @typedef {Object} fh.ClientFrame.$Properties
         * @property {fh.ClientHello.$Properties|null} [hello] ClientFrame hello
         * @property {fh.EnvelopeUpload.$Properties|null} [upload] ClientFrame upload
         * @property {fh.EnvelopeAck.$Properties|null} [ack] ClientFrame ack
         * @property {fh.Ping.$Properties|null} [ping] ClientFrame ping
         * @property {fh.TypingFrame.$Properties|null} [typing] ClientFrame typing
         * @property {fh.HistoryRequest.$Properties|null} [historyRequest] ClientFrame historyRequest
         * @property {fh.Nudge.$Properties|null} [nudge] ClientFrame nudge
         * @property {fh.CallSignal.$Properties|null} [callSignal] ClientFrame callSignal
         * @property {"hello"|"upload"|"ack"|"ping"|"typing"|"historyRequest"|"nudge"|"callSignal"} [kind] ClientFrame kind
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ClientFrame.
         * @memberof fh
         * @interface IClientFrame
         * @augments fh.ClientFrame.$Properties
         * @deprecated Use fh.ClientFrame.$Properties instead.
         */

        /**
         * Narrowed shape of a ClientFrame.
         * @typedef {{
         *   hello?: fh.ClientHello.$Shape|null;
         *   upload?: fh.EnvelopeUpload.$Shape|null;
         *   ack?: fh.EnvelopeAck.$Shape|null;
         *   ping?: fh.Ping.$Shape|null;
         *   typing?: fh.TypingFrame.$Shape|null;
         *   historyRequest?: fh.HistoryRequest.$Shape|null;
         *   nudge?: fh.Nudge.$Shape|null;
         *   callSignal?: fh.CallSignal.$Shape|null;
         *   $unknowns?: Array.<Uint8Array>;
         * } & (
         *   ({ kind?: undefined; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "hello"; hello: fh.ClientHello.$Shape; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "upload"; hello?: null; upload: fh.EnvelopeUpload.$Shape; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "ack"; hello?: null; upload?: null; ack: fh.EnvelopeAck.$Shape; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "ping"; hello?: null; upload?: null; ack?: null; ping: fh.Ping.$Shape; typing?: null; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "typing"; hello?: null; upload?: null; ack?: null; ping?: null; typing: fh.TypingFrame.$Shape; historyRequest?: null; nudge?: null; callSignal?: null }|{ kind?: "historyRequest"; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest: fh.HistoryRequest.$Shape; nudge?: null; callSignal?: null }|{ kind?: "nudge"; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge: fh.Nudge.$Shape; callSignal?: null }|{ kind?: "callSignal"; hello?: null; upload?: null; ack?: null; ping?: null; typing?: null; historyRequest?: null; nudge?: null; callSignal: fh.CallSignal.$Shape })
         * )} fh.ClientFrame.$Shape
         */

        /**
         * Constructs a new ClientFrame.
         * @memberof fh
         * @classdesc Represents a ClientFrame.
         * @constructor
         * @param {fh.ClientFrame.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ClientFrame = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ClientFrame hello.
         * @member {fh.ClientHello.$Properties|null|undefined} hello
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.hello = null;

        /**
         * ClientFrame upload.
         * @member {fh.EnvelopeUpload.$Properties|null|undefined} upload
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.upload = null;

        /**
         * ClientFrame ack.
         * @member {fh.EnvelopeAck.$Properties|null|undefined} ack
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.ack = null;

        /**
         * ClientFrame ping.
         * @member {fh.Ping.$Properties|null|undefined} ping
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.ping = null;

        /**
         * ClientFrame typing.
         * @member {fh.TypingFrame.$Properties|null|undefined} typing
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.typing = null;

        /**
         * ClientFrame historyRequest.
         * @member {fh.HistoryRequest.$Properties|null|undefined} historyRequest
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.historyRequest = null;

        /**
         * ClientFrame nudge.
         * @member {fh.Nudge.$Properties|null|undefined} nudge
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.nudge = null;

        /**
         * ClientFrame callSignal.
         * @member {fh.CallSignal.$Properties|null|undefined} callSignal
         * @memberof fh.ClientFrame
         * @instance
         */
        ClientFrame.prototype.callSignal = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * ClientFrame kind.
         * @member {"hello"|"upload"|"ack"|"ping"|"typing"|"historyRequest"|"nudge"|"callSignal"|undefined} kind
         * @memberof fh.ClientFrame
         * @instance
         */
        $Object.defineProperty(ClientFrame.prototype, "kind", {
            get: $util.oneOfGetter($oneOfFields = ["hello", "upload", "ack", "ping", "typing", "historyRequest", "nudge", "callSignal"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ClientFrame instance using the specified properties.
         * @function create
         * @memberof fh.ClientFrame
         * @static
         * @param {fh.ClientFrame.$Properties=} [properties] Properties to set
         * @returns {fh.ClientFrame} ClientFrame instance
         * @type {{
         *   (properties: fh.ClientFrame.$Shape): fh.ClientFrame & fh.ClientFrame.$Shape;
         *   (properties?: fh.ClientFrame.$Properties): fh.ClientFrame;
         * }}
         */
        ClientFrame.create = function(properties) {
            return new ClientFrame(properties);
        };

        /**
         * Encodes the specified ClientFrame message. Does not implicitly {@link fh.ClientFrame.verify|verify} messages.
         * @function encode
         * @memberof fh.ClientFrame
         * @static
         * @param {fh.ClientFrame.$Properties} message ClientFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientFrame.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.hello != null && $Object.hasOwnProperty.call(message, "hello"))
                $root.fh.ClientHello.encode(message.hello, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.upload != null && $Object.hasOwnProperty.call(message, "upload"))
                $root.fh.EnvelopeUpload.encode(message.upload, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.ack != null && $Object.hasOwnProperty.call(message, "ack"))
                $root.fh.EnvelopeAck.encode(message.ack, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.ping != null && $Object.hasOwnProperty.call(message, "ping"))
                $root.fh.Ping.encode(message.ping, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.typing != null && $Object.hasOwnProperty.call(message, "typing"))
                $root.fh.TypingFrame.encode(message.typing, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.historyRequest != null && $Object.hasOwnProperty.call(message, "historyRequest"))
                $root.fh.HistoryRequest.encode(message.historyRequest, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.nudge != null && $Object.hasOwnProperty.call(message, "nudge"))
                $root.fh.Nudge.encode(message.nudge, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.callSignal != null && $Object.hasOwnProperty.call(message, "callSignal"))
                $root.fh.CallSignal.encode(message.callSignal, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ClientFrame message, length delimited. Does not implicitly {@link fh.ClientFrame.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ClientFrame
         * @static
         * @param {fh.ClientFrame.$Properties} message ClientFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientFrame.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ClientFrame message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ClientFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ClientFrame & fh.ClientFrame.$Shape} ClientFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientFrame.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ClientFrame();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        message.hello = $root.fh.ClientHello.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hello);
                        message.kind = "hello";
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.upload = $root.fh.EnvelopeUpload.decode(reader, reader.uint32(), $undefined, _depth + 1, message.upload);
                        message.kind = "upload";
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.ack = $root.fh.EnvelopeAck.decode(reader, reader.uint32(), $undefined, _depth + 1, message.ack);
                        message.kind = "ack";
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.ping = $root.fh.Ping.decode(reader, reader.uint32(), $undefined, _depth + 1, message.ping);
                        message.kind = "ping";
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.typing = $root.fh.TypingFrame.decode(reader, reader.uint32(), $undefined, _depth + 1, message.typing);
                        message.kind = "typing";
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.historyRequest = $root.fh.HistoryRequest.decode(reader, reader.uint32(), $undefined, _depth + 1, message.historyRequest);
                        message.kind = "historyRequest";
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.nudge = $root.fh.Nudge.decode(reader, reader.uint32(), $undefined, _depth + 1, message.nudge);
                        message.kind = "nudge";
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.callSignal = $root.fh.CallSignal.decode(reader, reader.uint32(), $undefined, _depth + 1, message.callSignal);
                        message.kind = "callSignal";
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ClientFrame message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ClientFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ClientFrame & fh.ClientFrame.$Shape} ClientFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientFrame.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ClientFrame message.
         * @function verify
         * @memberof fh.ClientFrame
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ClientFrame.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.hello != null && $Object.hasOwnProperty.call(message, "hello")) {
                properties.kind = 1;
                {
                    let error = $root.fh.ClientHello.verify(message.hello, _depth + 1);
                    if (error)
                        return "hello." + error;
                }
            }
            if (message.upload != null && $Object.hasOwnProperty.call(message, "upload")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.EnvelopeUpload.verify(message.upload, _depth + 1);
                    if (error)
                        return "upload." + error;
                }
            }
            if (message.ack != null && $Object.hasOwnProperty.call(message, "ack")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.EnvelopeAck.verify(message.ack, _depth + 1);
                    if (error)
                        return "ack." + error;
                }
            }
            if (message.ping != null && $Object.hasOwnProperty.call(message, "ping")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.Ping.verify(message.ping, _depth + 1);
                    if (error)
                        return "ping." + error;
                }
            }
            if (message.typing != null && $Object.hasOwnProperty.call(message, "typing")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.TypingFrame.verify(message.typing, _depth + 1);
                    if (error)
                        return "typing." + error;
                }
            }
            if (message.historyRequest != null && $Object.hasOwnProperty.call(message, "historyRequest")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.HistoryRequest.verify(message.historyRequest, _depth + 1);
                    if (error)
                        return "historyRequest." + error;
                }
            }
            if (message.nudge != null && $Object.hasOwnProperty.call(message, "nudge")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.Nudge.verify(message.nudge, _depth + 1);
                    if (error)
                        return "nudge." + error;
                }
            }
            if (message.callSignal != null && $Object.hasOwnProperty.call(message, "callSignal")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.CallSignal.verify(message.callSignal, _depth + 1);
                    if (error)
                        return "callSignal." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ClientFrame message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ClientFrame
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ClientFrame} ClientFrame
         */
        ClientFrame.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ClientFrame)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ClientFrame: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ClientFrame();
            if (object.hello != null) {
                if (!$util.isObject(object.hello))
                    throw $TypeError(".fh.ClientFrame.hello: object expected");
                message.hello = $root.fh.ClientHello.fromObject(object.hello, _depth + 1);
            }
            if (object.upload != null) {
                if (!$util.isObject(object.upload))
                    throw $TypeError(".fh.ClientFrame.upload: object expected");
                message.upload = $root.fh.EnvelopeUpload.fromObject(object.upload, _depth + 1);
            }
            if (object.ack != null) {
                if (!$util.isObject(object.ack))
                    throw $TypeError(".fh.ClientFrame.ack: object expected");
                message.ack = $root.fh.EnvelopeAck.fromObject(object.ack, _depth + 1);
            }
            if (object.ping != null) {
                if (!$util.isObject(object.ping))
                    throw $TypeError(".fh.ClientFrame.ping: object expected");
                message.ping = $root.fh.Ping.fromObject(object.ping, _depth + 1);
            }
            if (object.typing != null) {
                if (!$util.isObject(object.typing))
                    throw $TypeError(".fh.ClientFrame.typing: object expected");
                message.typing = $root.fh.TypingFrame.fromObject(object.typing, _depth + 1);
            }
            if (object.historyRequest != null) {
                if (!$util.isObject(object.historyRequest))
                    throw $TypeError(".fh.ClientFrame.historyRequest: object expected");
                message.historyRequest = $root.fh.HistoryRequest.fromObject(object.historyRequest, _depth + 1);
            }
            if (object.nudge != null) {
                if (!$util.isObject(object.nudge))
                    throw $TypeError(".fh.ClientFrame.nudge: object expected");
                message.nudge = $root.fh.Nudge.fromObject(object.nudge, _depth + 1);
            }
            if (object.callSignal != null) {
                if (!$util.isObject(object.callSignal))
                    throw $TypeError(".fh.ClientFrame.callSignal: object expected");
                message.callSignal = $root.fh.CallSignal.fromObject(object.callSignal, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a ClientFrame message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ClientFrame
         * @static
         * @param {fh.ClientFrame} message ClientFrame
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ClientFrame.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (message.hello != null && $Object.hasOwnProperty.call(message, "hello")) {
                object.hello = $root.fh.ClientHello.toObject(message.hello, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "hello";
            }
            if (message.upload != null && $Object.hasOwnProperty.call(message, "upload")) {
                object.upload = $root.fh.EnvelopeUpload.toObject(message.upload, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "upload";
            }
            if (message.ack != null && $Object.hasOwnProperty.call(message, "ack")) {
                object.ack = $root.fh.EnvelopeAck.toObject(message.ack, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "ack";
            }
            if (message.ping != null && $Object.hasOwnProperty.call(message, "ping")) {
                object.ping = $root.fh.Ping.toObject(message.ping, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "ping";
            }
            if (message.typing != null && $Object.hasOwnProperty.call(message, "typing")) {
                object.typing = $root.fh.TypingFrame.toObject(message.typing, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "typing";
            }
            if (message.historyRequest != null && $Object.hasOwnProperty.call(message, "historyRequest")) {
                object.historyRequest = $root.fh.HistoryRequest.toObject(message.historyRequest, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "historyRequest";
            }
            if (message.nudge != null && $Object.hasOwnProperty.call(message, "nudge")) {
                object.nudge = $root.fh.Nudge.toObject(message.nudge, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "nudge";
            }
            if (message.callSignal != null && $Object.hasOwnProperty.call(message, "callSignal")) {
                object.callSignal = $root.fh.CallSignal.toObject(message.callSignal, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "callSignal";
            }
            return object;
        };

        /**
         * Converts this ClientFrame to JSON.
         * @function toJSON
         * @memberof fh.ClientFrame
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ClientFrame.prototype.toJSON = function() {
            return ClientFrame.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ClientFrame
         * @function getTypeUrl
         * @memberof fh.ClientFrame
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ClientFrame.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ClientFrame";
        };

        return ClientFrame;
    })();

    fh.ClientHello = (function() {

        /**
         * Properties of a ClientHello.
         * @typedef {Object} fh.ClientHello.$Properties
         * @property {string|null} [sessionToken] ClientHello sessionToken
         * @property {number|null} [deviceNumber] ClientHello deviceNumber
         * @property {number|null} [protocolMajor] ClientHello protocolMajor
         * @property {number|null} [protocolMinor] ClientHello protocolMinor
         * @property {number|null} [protocolPatch] ClientHello protocolPatch
         * @property {string|null} [clientName] ClientHello clientName
         * @property {string|null} [clientVersion] ClientHello clientVersion
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ClientHello.
         * @memberof fh
         * @interface IClientHello
         * @augments fh.ClientHello.$Properties
         * @deprecated Use fh.ClientHello.$Properties instead.
         */

        /**
         * Shape of a ClientHello.
         * @typedef {fh.ClientHello.$Properties} fh.ClientHello.$Shape
         */

        /**
         * Constructs a new ClientHello.
         * @memberof fh
         * @classdesc Represents a ClientHello.
         * @constructor
         * @param {fh.ClientHello.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ClientHello = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ClientHello sessionToken.
         * @member {string} sessionToken
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.sessionToken = "";

        /**
         * ClientHello deviceNumber.
         * @member {number} deviceNumber
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.deviceNumber = 0;

        /**
         * ClientHello protocolMajor.
         * @member {number} protocolMajor
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.protocolMajor = 0;

        /**
         * ClientHello protocolMinor.
         * @member {number} protocolMinor
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.protocolMinor = 0;

        /**
         * ClientHello protocolPatch.
         * @member {number} protocolPatch
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.protocolPatch = 0;

        /**
         * ClientHello clientName.
         * @member {string} clientName
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.clientName = "";

        /**
         * ClientHello clientVersion.
         * @member {string} clientVersion
         * @memberof fh.ClientHello
         * @instance
         */
        ClientHello.prototype.clientVersion = "";

        /**
         * Creates a new ClientHello instance using the specified properties.
         * @function create
         * @memberof fh.ClientHello
         * @static
         * @param {fh.ClientHello.$Properties=} [properties] Properties to set
         * @returns {fh.ClientHello} ClientHello instance
         * @type {{
         *   (properties: fh.ClientHello.$Shape): fh.ClientHello & fh.ClientHello.$Shape;
         *   (properties?: fh.ClientHello.$Properties): fh.ClientHello;
         * }}
         */
        ClientHello.create = function(properties) {
            return new ClientHello(properties);
        };

        /**
         * Encodes the specified ClientHello message. Does not implicitly {@link fh.ClientHello.verify|verify} messages.
         * @function encode
         * @memberof fh.ClientHello
         * @static
         * @param {fh.ClientHello.$Properties} message ClientHello message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientHello.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.sessionToken != null && $Object.hasOwnProperty.call(message, "sessionToken") && message.sessionToken !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.sessionToken);
            if (message.deviceNumber != null && $Object.hasOwnProperty.call(message, "deviceNumber") && message.deviceNumber !== 0)
                writer.uint32(/* id 2, wireType 0 =*/16).uint32(message.deviceNumber);
            if (message.protocolMajor != null && $Object.hasOwnProperty.call(message, "protocolMajor") && message.protocolMajor !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.protocolMajor);
            if (message.protocolMinor != null && $Object.hasOwnProperty.call(message, "protocolMinor") && message.protocolMinor !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.protocolMinor);
            if (message.protocolPatch != null && $Object.hasOwnProperty.call(message, "protocolPatch") && message.protocolPatch !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.protocolPatch);
            if (message.clientName != null && $Object.hasOwnProperty.call(message, "clientName") && message.clientName !== "")
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.clientName);
            if (message.clientVersion != null && $Object.hasOwnProperty.call(message, "clientVersion") && message.clientVersion !== "")
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.clientVersion);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ClientHello message, length delimited. Does not implicitly {@link fh.ClientHello.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ClientHello
         * @static
         * @param {fh.ClientHello.$Properties} message ClientHello message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ClientHello.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ClientHello message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ClientHello
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ClientHello & fh.ClientHello.$Shape} ClientHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientHello.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ClientHello();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.sessionToken = value;
                        else
                            delete message.sessionToken;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.deviceNumber = value;
                        else
                            delete message.deviceNumber;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.protocolMajor = value;
                        else
                            delete message.protocolMajor;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.protocolMinor = value;
                        else
                            delete message.protocolMinor;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.protocolPatch = value;
                        else
                            delete message.protocolPatch;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.clientName = value;
                        else
                            delete message.clientName;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.clientVersion = value;
                        else
                            delete message.clientVersion;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ClientHello message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ClientHello
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ClientHello & fh.ClientHello.$Shape} ClientHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ClientHello.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ClientHello message.
         * @function verify
         * @memberof fh.ClientHello
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ClientHello.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.sessionToken != null && $Object.hasOwnProperty.call(message, "sessionToken"))
                if (!$util.isString(message.sessionToken))
                    return "sessionToken: string expected";
            if (message.deviceNumber != null && $Object.hasOwnProperty.call(message, "deviceNumber"))
                if (!$util.isInteger(message.deviceNumber))
                    return "deviceNumber: integer expected";
            if (message.protocolMajor != null && $Object.hasOwnProperty.call(message, "protocolMajor"))
                if (!$util.isInteger(message.protocolMajor))
                    return "protocolMajor: integer expected";
            if (message.protocolMinor != null && $Object.hasOwnProperty.call(message, "protocolMinor"))
                if (!$util.isInteger(message.protocolMinor))
                    return "protocolMinor: integer expected";
            if (message.protocolPatch != null && $Object.hasOwnProperty.call(message, "protocolPatch"))
                if (!$util.isInteger(message.protocolPatch))
                    return "protocolPatch: integer expected";
            if (message.clientName != null && $Object.hasOwnProperty.call(message, "clientName"))
                if (!$util.isString(message.clientName))
                    return "clientName: string expected";
            if (message.clientVersion != null && $Object.hasOwnProperty.call(message, "clientVersion"))
                if (!$util.isString(message.clientVersion))
                    return "clientVersion: string expected";
            return null;
        };

        /**
         * Creates a ClientHello message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ClientHello
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ClientHello} ClientHello
         */
        ClientHello.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ClientHello)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ClientHello: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ClientHello();
            if (object.sessionToken != null)
                if (typeof object.sessionToken !== "string" || object.sessionToken.length)
                    message.sessionToken = $String(object.sessionToken);
            if (object.deviceNumber != null)
                if ($Number(object.deviceNumber) !== 0)
                    message.deviceNumber = object.deviceNumber >>> 0;
            if (object.protocolMajor != null)
                if ($Number(object.protocolMajor) !== 0)
                    message.protocolMajor = object.protocolMajor >>> 0;
            if (object.protocolMinor != null)
                if ($Number(object.protocolMinor) !== 0)
                    message.protocolMinor = object.protocolMinor >>> 0;
            if (object.protocolPatch != null)
                if ($Number(object.protocolPatch) !== 0)
                    message.protocolPatch = object.protocolPatch >>> 0;
            if (object.clientName != null)
                if (typeof object.clientName !== "string" || object.clientName.length)
                    message.clientName = $String(object.clientName);
            if (object.clientVersion != null)
                if (typeof object.clientVersion !== "string" || object.clientVersion.length)
                    message.clientVersion = $String(object.clientVersion);
            return message;
        };

        /**
         * Creates a plain object from a ClientHello message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ClientHello
         * @static
         * @param {fh.ClientHello} message ClientHello
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ClientHello.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.sessionToken = "";
                object.deviceNumber = 0;
                object.protocolMajor = 0;
                object.protocolMinor = 0;
                object.protocolPatch = 0;
                object.clientName = "";
                object.clientVersion = "";
            }
            if (message.sessionToken != null && $Object.hasOwnProperty.call(message, "sessionToken"))
                object.sessionToken = message.sessionToken;
            if (message.deviceNumber != null && $Object.hasOwnProperty.call(message, "deviceNumber"))
                object.deviceNumber = message.deviceNumber;
            if (message.protocolMajor != null && $Object.hasOwnProperty.call(message, "protocolMajor"))
                object.protocolMajor = message.protocolMajor;
            if (message.protocolMinor != null && $Object.hasOwnProperty.call(message, "protocolMinor"))
                object.protocolMinor = message.protocolMinor;
            if (message.protocolPatch != null && $Object.hasOwnProperty.call(message, "protocolPatch"))
                object.protocolPatch = message.protocolPatch;
            if (message.clientName != null && $Object.hasOwnProperty.call(message, "clientName"))
                object.clientName = message.clientName;
            if (message.clientVersion != null && $Object.hasOwnProperty.call(message, "clientVersion"))
                object.clientVersion = message.clientVersion;
            return object;
        };

        /**
         * Converts this ClientHello to JSON.
         * @function toJSON
         * @memberof fh.ClientHello
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ClientHello.prototype.toJSON = function() {
            return ClientHello.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ClientHello
         * @function getTypeUrl
         * @memberof fh.ClientHello
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ClientHello.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ClientHello";
        };

        return ClientHello;
    })();

    fh.EnvelopeUpload = (function() {

        /**
         * Properties of an EnvelopeUpload.
         * @typedef {Object} fh.EnvelopeUpload.$Properties
         * @property {Array.<fh.Envelope.$Properties>|null} [envelopes] EnvelopeUpload envelopes
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an EnvelopeUpload.
         * @memberof fh
         * @interface IEnvelopeUpload
         * @augments fh.EnvelopeUpload.$Properties
         * @deprecated Use fh.EnvelopeUpload.$Properties instead.
         */

        /**
         * Shape of an EnvelopeUpload.
         * @typedef {fh.EnvelopeUpload.$Properties} fh.EnvelopeUpload.$Shape
         */

        /**
         * Constructs a new EnvelopeUpload.
         * @memberof fh
         * @classdesc Represents an EnvelopeUpload.
         * @constructor
         * @param {fh.EnvelopeUpload.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const EnvelopeUpload = function (properties) {
            this.envelopes = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * EnvelopeUpload envelopes.
         * @member {Array.<fh.Envelope.$Properties>} envelopes
         * @memberof fh.EnvelopeUpload
         * @instance
         */
        EnvelopeUpload.prototype.envelopes = $util.emptyArray;

        /**
         * Creates a new EnvelopeUpload instance using the specified properties.
         * @function create
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {fh.EnvelopeUpload.$Properties=} [properties] Properties to set
         * @returns {fh.EnvelopeUpload} EnvelopeUpload instance
         * @type {{
         *   (properties: fh.EnvelopeUpload.$Shape): fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape;
         *   (properties?: fh.EnvelopeUpload.$Properties): fh.EnvelopeUpload;
         * }}
         */
        EnvelopeUpload.create = function(properties) {
            return new EnvelopeUpload(properties);
        };

        /**
         * Encodes the specified EnvelopeUpload message. Does not implicitly {@link fh.EnvelopeUpload.verify|verify} messages.
         * @function encode
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {fh.EnvelopeUpload.$Properties} message EnvelopeUpload message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EnvelopeUpload.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.envelopes != null && message.envelopes.length)
                for (let i = 0; i < message.envelopes.length; ++i)
                    $root.fh.Envelope.encode(message.envelopes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified EnvelopeUpload message, length delimited. Does not implicitly {@link fh.EnvelopeUpload.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {fh.EnvelopeUpload.$Properties} message EnvelopeUpload message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EnvelopeUpload.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an EnvelopeUpload message from the specified reader or buffer.
         * @function decode
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape} EnvelopeUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EnvelopeUpload.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.EnvelopeUpload();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if (!(message.envelopes && message.envelopes.length))
                            message.envelopes = [];
                        message.envelopes.push($root.fh.Envelope.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an EnvelopeUpload message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.EnvelopeUpload & fh.EnvelopeUpload.$Shape} EnvelopeUpload
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EnvelopeUpload.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an EnvelopeUpload message.
         * @function verify
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        EnvelopeUpload.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.envelopes != null && $Object.hasOwnProperty.call(message, "envelopes")) {
                if (!$Array.isArray(message.envelopes))
                    return "envelopes: array expected";
                for (let i = 0; i < message.envelopes.length; ++i) {
                    let error = $root.fh.Envelope.verify(message.envelopes[i], _depth + 1);
                    if (error)
                        return "envelopes." + error;
                }
            }
            return null;
        };

        /**
         * Creates an EnvelopeUpload message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.EnvelopeUpload} EnvelopeUpload
         */
        EnvelopeUpload.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.EnvelopeUpload)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.EnvelopeUpload: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.EnvelopeUpload();
            if (object.envelopes) {
                if (!$Array.isArray(object.envelopes))
                    throw $TypeError(".fh.EnvelopeUpload.envelopes: array expected");
                message.envelopes = $Array(object.envelopes.length);
                for (let i = 0; i < object.envelopes.length; ++i) {
                    if (!$util.isObject(object.envelopes[i]))
                        throw $TypeError(".fh.EnvelopeUpload.envelopes: object expected");
                    message.envelopes[i] = $root.fh.Envelope.fromObject(object.envelopes[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from an EnvelopeUpload message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {fh.EnvelopeUpload} message EnvelopeUpload
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        EnvelopeUpload.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.envelopes = [];
            if (message.envelopes && message.envelopes.length) {
                object.envelopes = $Array(message.envelopes.length);
                for (let j = 0; j < message.envelopes.length; ++j)
                    object.envelopes[j] = $root.fh.Envelope.toObject(message.envelopes[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this EnvelopeUpload to JSON.
         * @function toJSON
         * @memberof fh.EnvelopeUpload
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        EnvelopeUpload.prototype.toJSON = function() {
            return EnvelopeUpload.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for EnvelopeUpload
         * @function getTypeUrl
         * @memberof fh.EnvelopeUpload
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        EnvelopeUpload.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.EnvelopeUpload";
        };

        return EnvelopeUpload;
    })();

    fh.EnvelopeAck = (function() {

        /**
         * Properties of an EnvelopeAck.
         * @typedef {Object} fh.EnvelopeAck.$Properties
         * @property {Array.<Uint8Array>|null} [envelopeIds] EnvelopeAck envelopeIds
         * @property {Array.<number|Long>|null} [serverTimestamps] EnvelopeAck serverTimestamps
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an EnvelopeAck.
         * @memberof fh
         * @interface IEnvelopeAck
         * @augments fh.EnvelopeAck.$Properties
         * @deprecated Use fh.EnvelopeAck.$Properties instead.
         */

        /**
         * Shape of an EnvelopeAck.
         * @typedef {fh.EnvelopeAck.$Properties} fh.EnvelopeAck.$Shape
         */

        /**
         * Constructs a new EnvelopeAck.
         * @memberof fh
         * @classdesc Represents an EnvelopeAck.
         * @constructor
         * @param {fh.EnvelopeAck.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const EnvelopeAck = function (properties) {
            this.envelopeIds = [];
            this.serverTimestamps = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * EnvelopeAck envelopeIds.
         * @member {Array.<Uint8Array>} envelopeIds
         * @memberof fh.EnvelopeAck
         * @instance
         */
        EnvelopeAck.prototype.envelopeIds = $util.emptyArray;

        /**
         * EnvelopeAck serverTimestamps.
         * @member {Array.<number|Long>} serverTimestamps
         * @memberof fh.EnvelopeAck
         * @instance
         */
        EnvelopeAck.prototype.serverTimestamps = $util.emptyArray;

        /**
         * Creates a new EnvelopeAck instance using the specified properties.
         * @function create
         * @memberof fh.EnvelopeAck
         * @static
         * @param {fh.EnvelopeAck.$Properties=} [properties] Properties to set
         * @returns {fh.EnvelopeAck} EnvelopeAck instance
         * @type {{
         *   (properties: fh.EnvelopeAck.$Shape): fh.EnvelopeAck & fh.EnvelopeAck.$Shape;
         *   (properties?: fh.EnvelopeAck.$Properties): fh.EnvelopeAck;
         * }}
         */
        EnvelopeAck.create = function(properties) {
            return new EnvelopeAck(properties);
        };

        /**
         * Encodes the specified EnvelopeAck message. Does not implicitly {@link fh.EnvelopeAck.verify|verify} messages.
         * @function encode
         * @memberof fh.EnvelopeAck
         * @static
         * @param {fh.EnvelopeAck.$Properties} message EnvelopeAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EnvelopeAck.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.envelopeIds != null && message.envelopeIds.length)
                for (let i = 0; i < message.envelopeIds.length; ++i)
                    writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.envelopeIds[i]);
            if (message.serverTimestamps != null && message.serverTimestamps.length)
                writer.uint32(/* id 2, wireType 2 =*/18).int64s(message.serverTimestamps);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified EnvelopeAck message, length delimited. Does not implicitly {@link fh.EnvelopeAck.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.EnvelopeAck
         * @static
         * @param {fh.EnvelopeAck.$Properties} message EnvelopeAck message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EnvelopeAck.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an EnvelopeAck message from the specified reader or buffer.
         * @function decode
         * @memberof fh.EnvelopeAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.EnvelopeAck & fh.EnvelopeAck.$Shape} EnvelopeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EnvelopeAck.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.EnvelopeAck();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if (!(message.envelopeIds && message.envelopeIds.length))
                            message.envelopeIds = [];
                        message.envelopeIds.push(reader.bytes());
                        continue;
                    }
                case 2: {
                        if (wireType === 2) {
                            if (!(message.serverTimestamps && message.serverTimestamps.length))
                                message.serverTimestamps = [];
                            reader.int64s(message.serverTimestamps);
                            continue;
                        }
                        if (wireType !== 0)
                            break;
                        if (!(message.serverTimestamps && message.serverTimestamps.length))
                            message.serverTimestamps = [];
                        message.serverTimestamps.push(reader.int64());
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an EnvelopeAck message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.EnvelopeAck
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.EnvelopeAck & fh.EnvelopeAck.$Shape} EnvelopeAck
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EnvelopeAck.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an EnvelopeAck message.
         * @function verify
         * @memberof fh.EnvelopeAck
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        EnvelopeAck.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.envelopeIds != null && $Object.hasOwnProperty.call(message, "envelopeIds")) {
                if (!$Array.isArray(message.envelopeIds))
                    return "envelopeIds: array expected";
                for (let i = 0; i < message.envelopeIds.length; ++i)
                    if (!(message.envelopeIds[i] && typeof message.envelopeIds[i].length === "number" || $util.isString(message.envelopeIds[i])))
                        return "envelopeIds: buffer[] expected";
            }
            if (message.serverTimestamps != null && $Object.hasOwnProperty.call(message, "serverTimestamps")) {
                if (!$Array.isArray(message.serverTimestamps))
                    return "serverTimestamps: array expected";
                for (let i = 0; i < message.serverTimestamps.length; ++i)
                    if (!$util.isInteger(message.serverTimestamps[i]) && !(message.serverTimestamps[i] && $util.isInteger(message.serverTimestamps[i].low) && $util.isInteger(message.serverTimestamps[i].high)))
                        return "serverTimestamps: integer|Long[] expected";
            }
            return null;
        };

        /**
         * Creates an EnvelopeAck message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.EnvelopeAck
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.EnvelopeAck} EnvelopeAck
         */
        EnvelopeAck.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.EnvelopeAck)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.EnvelopeAck: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.EnvelopeAck();
            if (object.envelopeIds) {
                if (!$Array.isArray(object.envelopeIds))
                    throw $TypeError(".fh.EnvelopeAck.envelopeIds: array expected");
                message.envelopeIds = $Array(object.envelopeIds.length);
                for (let i = 0; i < object.envelopeIds.length; ++i)
                    if (typeof object.envelopeIds[i] === "string")
                        $util.base64.decode(object.envelopeIds[i], message.envelopeIds[i] = $util.newBuffer($util.base64.length(object.envelopeIds[i])), 0);
                    else if (object.envelopeIds[i].length >= 0)
                        message.envelopeIds[i] = object.envelopeIds[i];
            }
            if (object.serverTimestamps) {
                if (!$Array.isArray(object.serverTimestamps))
                    throw $TypeError(".fh.EnvelopeAck.serverTimestamps: array expected");
                message.serverTimestamps = $Array(object.serverTimestamps.length);
                for (let i = 0; i < object.serverTimestamps.length; ++i)
                    if ($util.Long)
                        message.serverTimestamps[i] = $util.Long.fromValue(object.serverTimestamps[i], false);
                    else if (typeof object.serverTimestamps[i] === "string")
                        message.serverTimestamps[i] = $parseInt(object.serverTimestamps[i], 10);
                    else if (typeof object.serverTimestamps[i] === "number")
                        message.serverTimestamps[i] = object.serverTimestamps[i];
                    else if (typeof object.serverTimestamps[i] === "object")
                        message.serverTimestamps[i] = new $util.LongBits(object.serverTimestamps[i].low >>> 0, object.serverTimestamps[i].high >>> 0).toNumber();
            }
            return message;
        };

        /**
         * Creates a plain object from an EnvelopeAck message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.EnvelopeAck
         * @static
         * @param {fh.EnvelopeAck} message EnvelopeAck
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        EnvelopeAck.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults) {
                object.envelopeIds = [];
                object.serverTimestamps = [];
            }
            if (message.envelopeIds && message.envelopeIds.length) {
                object.envelopeIds = $Array(message.envelopeIds.length);
                for (let j = 0; j < message.envelopeIds.length; ++j)
                    object.envelopeIds[j] = options.bytes === $String ? $util.base64.encode(message.envelopeIds[j], 0, message.envelopeIds[j].length) : options.bytes === $Array ? $Array.prototype.slice.call(message.envelopeIds[j]) : message.envelopeIds[j];
            }
            if (message.serverTimestamps && message.serverTimestamps.length) {
                object.serverTimestamps = $Array(message.serverTimestamps.length);
                for (let j = 0; j < message.serverTimestamps.length; ++j)
                    if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                        object.serverTimestamps[j] = typeof message.serverTimestamps[j] === "number" ? $BigInt(message.serverTimestamps[j]) : $util.Long.fromBits(message.serverTimestamps[j].low >>> 0, message.serverTimestamps[j].high >>> 0, false).toBigInt();
                    else if (typeof message.serverTimestamps[j] === "number")
                        object.serverTimestamps[j] = options.longs === $String ? $String(message.serverTimestamps[j]) : message.serverTimestamps[j];
                    else
                        object.serverTimestamps[j] = options.longs === $String ? $util.Long.prototype.toString.call(message.serverTimestamps[j]) : options.longs === $Number ? new $util.LongBits(message.serverTimestamps[j].low >>> 0, message.serverTimestamps[j].high >>> 0).toNumber() : message.serverTimestamps[j];
            }
            return object;
        };

        /**
         * Converts this EnvelopeAck to JSON.
         * @function toJSON
         * @memberof fh.EnvelopeAck
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        EnvelopeAck.prototype.toJSON = function() {
            return EnvelopeAck.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for EnvelopeAck
         * @function getTypeUrl
         * @memberof fh.EnvelopeAck
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        EnvelopeAck.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.EnvelopeAck";
        };

        return EnvelopeAck;
    })();

    fh.Ping = (function() {

        /**
         * Properties of a Ping.
         * @typedef {Object} fh.Ping.$Properties
         * @property {number|Long|null} [clientTimestamp] Ping clientTimestamp
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Ping.
         * @memberof fh
         * @interface IPing
         * @augments fh.Ping.$Properties
         * @deprecated Use fh.Ping.$Properties instead.
         */

        /**
         * Shape of a Ping.
         * @typedef {fh.Ping.$Properties} fh.Ping.$Shape
         */

        /**
         * Constructs a new Ping.
         * @memberof fh
         * @classdesc Represents a Ping.
         * @constructor
         * @param {fh.Ping.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Ping = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Ping clientTimestamp.
         * @member {number|Long} clientTimestamp
         * @memberof fh.Ping
         * @instance
         */
        Ping.prototype.clientTimestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new Ping instance using the specified properties.
         * @function create
         * @memberof fh.Ping
         * @static
         * @param {fh.Ping.$Properties=} [properties] Properties to set
         * @returns {fh.Ping} Ping instance
         * @type {{
         *   (properties: fh.Ping.$Shape): fh.Ping & fh.Ping.$Shape;
         *   (properties?: fh.Ping.$Properties): fh.Ping;
         * }}
         */
        Ping.create = function(properties) {
            return new Ping(properties);
        };

        /**
         * Encodes the specified Ping message. Does not implicitly {@link fh.Ping.verify|verify} messages.
         * @function encode
         * @memberof fh.Ping
         * @static
         * @param {fh.Ping.$Properties} message Ping message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Ping.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp") && (typeof message.clientTimestamp === "object" ? message.clientTimestamp.low || message.clientTimestamp.high : message.clientTimestamp !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.clientTimestamp);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Ping message, length delimited. Does not implicitly {@link fh.Ping.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.Ping
         * @static
         * @param {fh.Ping.$Properties} message Ping message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Ping.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Ping message from the specified reader or buffer.
         * @function decode
         * @memberof fh.Ping
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.Ping & fh.Ping.$Shape} Ping
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Ping.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.Ping();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.clientTimestamp = value;
                        else
                            delete message.clientTimestamp;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a Ping message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.Ping
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.Ping & fh.Ping.$Shape} Ping
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Ping.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Ping message.
         * @function verify
         * @memberof fh.Ping
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Ping.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp"))
                if (!$util.isInteger(message.clientTimestamp) && !(message.clientTimestamp && $util.isInteger(message.clientTimestamp.low) && $util.isInteger(message.clientTimestamp.high)))
                    return "clientTimestamp: integer|Long expected";
            return null;
        };

        /**
         * Creates a Ping message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.Ping
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.Ping} Ping
         */
        Ping.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.Ping)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.Ping: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.Ping();
            if (object.clientTimestamp != null)
                if (typeof object.clientTimestamp === "object" ? object.clientTimestamp.low || object.clientTimestamp.high : $Number(object.clientTimestamp) !== 0)
                    if ($util.Long)
                        message.clientTimestamp = $util.Long.fromValue(object.clientTimestamp, true);
                    else if (typeof object.clientTimestamp === "string")
                        message.clientTimestamp = $parseInt(object.clientTimestamp, 10);
                    else if (typeof object.clientTimestamp === "number")
                        message.clientTimestamp = object.clientTimestamp;
                    else if (typeof object.clientTimestamp === "object")
                        message.clientTimestamp = new $util.LongBits(object.clientTimestamp.low >>> 0, object.clientTimestamp.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a Ping message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.Ping
         * @static
         * @param {fh.Ping} message Ping
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Ping.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.clientTimestamp = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.clientTimestamp = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.clientTimestamp = typeof message.clientTimestamp === "number" ? $BigInt(message.clientTimestamp) : $util.Long.fromBits(message.clientTimestamp.low >>> 0, message.clientTimestamp.high >>> 0, true).toBigInt();
                else if (typeof message.clientTimestamp === "number")
                    object.clientTimestamp = options.longs === $String ? $String(message.clientTimestamp) : message.clientTimestamp;
                else
                    object.clientTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.clientTimestamp) : options.longs === $Number ? new $util.LongBits(message.clientTimestamp.low >>> 0, message.clientTimestamp.high >>> 0).toNumber(true) : message.clientTimestamp;
            return object;
        };

        /**
         * Converts this Ping to JSON.
         * @function toJSON
         * @memberof fh.Ping
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Ping.prototype.toJSON = function() {
            return Ping.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Ping
         * @function getTypeUrl
         * @memberof fh.Ping
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Ping.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.Ping";
        };

        return Ping;
    })();

    fh.ServerFrame = (function() {

        /**
         * Properties of a ServerFrame.
         * @typedef {Object} fh.ServerFrame.$Properties
         * @property {fh.ServerHello.$Properties|null} [hello] ServerFrame hello
         * @property {fh.EnvelopeDelivery.$Properties|null} [delivery] ServerFrame delivery
         * @property {fh.EnvelopeAck.$Properties|null} [receipt] ServerFrame receipt
         * @property {fh.Pong.$Properties|null} [pong] ServerFrame pong
         * @property {fh.ErrorFrame.$Properties|null} [error] ServerFrame error
         * @property {fh.PresenceUpdate.$Properties|null} [presence] ServerFrame presence
         * @property {fh.BotMessageDelivery.$Properties|null} [botMessage] ServerFrame botMessage
         * @property {fh.ChannelPostDelivery.$Properties|null} [channelPost] ServerFrame channelPost
         * @property {fh.TypingDelivery.$Properties|null} [typing] ServerFrame typing
         * @property {fh.ReadReceiptDelivery.$Properties|null} [readReceipt] ServerFrame readReceipt
         * @property {fh.ConversationUpdatedDelivery.$Properties|null} [conversationUpdated] ServerFrame conversationUpdated
         * @property {fh.HistoryRequestRelay.$Properties|null} [historyRequestRelay] ServerFrame historyRequestRelay
         * @property {fh.NudgeDelivery.$Properties|null} [nudge] ServerFrame nudge
         * @property {fh.NudgeResult.$Properties|null} [nudgeResult] ServerFrame nudgeResult
         * @property {fh.ConversationExpiredDelivery.$Properties|null} [conversationExpired] ServerFrame conversationExpired
         * @property {fh.ScheduledEnvelopeCreated.$Properties|null} [scheduledCreated] ServerFrame scheduledCreated
         * @property {fh.ScheduledEnvelopeCancelled.$Properties|null} [scheduledCancelled] ServerFrame scheduledCancelled
         * @property {fh.FoldersUpdated.$Properties|null} [foldersUpdated] ServerFrame foldersUpdated
         * @property {fh.CallSignal.$Properties|null} [callSignal] ServerFrame callSignal
         * @property {fh.BotMessageEdited.$Properties|null} [botMessageEdited] ServerFrame botMessageEdited
         * @property {fh.BotMessageDeleted.$Properties|null} [botMessageDeleted] ServerFrame botMessageDeleted
         * @property {fh.BotCallbackAnswered.$Properties|null} [botCallbackAnswered] ServerFrame botCallbackAnswered
         * @property {fh.PollUpdated.$Properties|null} [pollUpdated] ServerFrame pollUpdated
         * @property {fh.PollDeleted.$Properties|null} [pollDeleted] ServerFrame pollDeleted
         * @property {"hello"|"delivery"|"receipt"|"pong"|"error"|"presence"|"botMessage"|"channelPost"|"typing"|"readReceipt"|"conversationUpdated"|"historyRequestRelay"|"nudge"|"nudgeResult"|"conversationExpired"|"scheduledCreated"|"scheduledCancelled"|"foldersUpdated"|"callSignal"|"botMessageEdited"|"botMessageDeleted"|"botCallbackAnswered"|"pollUpdated"|"pollDeleted"} [kind] ServerFrame kind
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ServerFrame.
         * @memberof fh
         * @interface IServerFrame
         * @augments fh.ServerFrame.$Properties
         * @deprecated Use fh.ServerFrame.$Properties instead.
         */

        /**
         * Narrowed shape of a ServerFrame.
         * @typedef {{
         *   hello?: fh.ServerHello.$Shape|null;
         *   delivery?: fh.EnvelopeDelivery.$Shape|null;
         *   receipt?: fh.EnvelopeAck.$Shape|null;
         *   pong?: fh.Pong.$Shape|null;
         *   error?: fh.ErrorFrame.$Shape|null;
         *   presence?: fh.PresenceUpdate.$Shape|null;
         *   botMessage?: fh.BotMessageDelivery.$Shape|null;
         *   channelPost?: fh.ChannelPostDelivery.$Shape|null;
         *   typing?: fh.TypingDelivery.$Shape|null;
         *   readReceipt?: fh.ReadReceiptDelivery.$Shape|null;
         *   conversationUpdated?: fh.ConversationUpdatedDelivery.$Shape|null;
         *   historyRequestRelay?: fh.HistoryRequestRelay.$Shape|null;
         *   nudge?: fh.NudgeDelivery.$Shape|null;
         *   nudgeResult?: fh.NudgeResult.$Shape|null;
         *   conversationExpired?: fh.ConversationExpiredDelivery.$Shape|null;
         *   scheduledCreated?: fh.ScheduledEnvelopeCreated.$Shape|null;
         *   scheduledCancelled?: fh.ScheduledEnvelopeCancelled.$Shape|null;
         *   foldersUpdated?: fh.FoldersUpdated.$Shape|null;
         *   callSignal?: fh.CallSignal.$Shape|null;
         *   botMessageEdited?: fh.BotMessageEdited.$Shape|null;
         *   botMessageDeleted?: fh.BotMessageDeleted.$Shape|null;
         *   botCallbackAnswered?: fh.BotCallbackAnswered.$Shape|null;
         *   pollUpdated?: fh.PollUpdated.$Shape|null;
         *   pollDeleted?: fh.PollDeleted.$Shape|null;
         *   $unknowns?: Array.<Uint8Array>;
         * } & (
         *   ({ kind?: undefined; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "hello"; hello: fh.ServerHello.$Shape; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "delivery"; hello?: null; delivery: fh.EnvelopeDelivery.$Shape; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "receipt"; hello?: null; delivery?: null; receipt: fh.EnvelopeAck.$Shape; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "pong"; hello?: null; delivery?: null; receipt?: null; pong: fh.Pong.$Shape; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "error"; hello?: null; delivery?: null; receipt?: null; pong?: null; error: fh.ErrorFrame.$Shape; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "presence"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence: fh.PresenceUpdate.$Shape; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botMessage"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage: fh.BotMessageDelivery.$Shape; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "channelPost"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost: fh.ChannelPostDelivery.$Shape; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "typing"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing: fh.TypingDelivery.$Shape; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "readReceipt"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt: fh.ReadReceiptDelivery.$Shape; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "conversationUpdated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated: fh.ConversationUpdatedDelivery.$Shape; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "historyRequestRelay"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay: fh.HistoryRequestRelay.$Shape; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "nudge"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge: fh.NudgeDelivery.$Shape; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "nudgeResult"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult: fh.NudgeResult.$Shape; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "conversationExpired"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired: fh.ConversationExpiredDelivery.$Shape; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "scheduledCreated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated: fh.ScheduledEnvelopeCreated.$Shape; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "scheduledCancelled"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled: fh.ScheduledEnvelopeCancelled.$Shape; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "foldersUpdated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated: fh.FoldersUpdated.$Shape; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "callSignal"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal: fh.CallSignal.$Shape; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botMessageEdited"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited: fh.BotMessageEdited.$Shape; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botMessageDeleted"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted: fh.BotMessageDeleted.$Shape; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted?: null }|{ kind?: "botCallbackAnswered"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered: fh.BotCallbackAnswered.$Shape; pollUpdated?: null; pollDeleted?: null }|{ kind?: "pollUpdated"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated: fh.PollUpdated.$Shape; pollDeleted?: null }|{ kind?: "pollDeleted"; hello?: null; delivery?: null; receipt?: null; pong?: null; error?: null; presence?: null; botMessage?: null; channelPost?: null; typing?: null; readReceipt?: null; conversationUpdated?: null; historyRequestRelay?: null; nudge?: null; nudgeResult?: null; conversationExpired?: null; scheduledCreated?: null; scheduledCancelled?: null; foldersUpdated?: null; callSignal?: null; botMessageEdited?: null; botMessageDeleted?: null; botCallbackAnswered?: null; pollUpdated?: null; pollDeleted: fh.PollDeleted.$Shape })
         * )} fh.ServerFrame.$Shape
         */

        /**
         * Constructs a new ServerFrame.
         * @memberof fh
         * @classdesc Represents a ServerFrame.
         * @constructor
         * @param {fh.ServerFrame.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ServerFrame = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ServerFrame hello.
         * @member {fh.ServerHello.$Properties|null|undefined} hello
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.hello = null;

        /**
         * ServerFrame delivery.
         * @member {fh.EnvelopeDelivery.$Properties|null|undefined} delivery
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.delivery = null;

        /**
         * ServerFrame receipt.
         * @member {fh.EnvelopeAck.$Properties|null|undefined} receipt
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.receipt = null;

        /**
         * ServerFrame pong.
         * @member {fh.Pong.$Properties|null|undefined} pong
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.pong = null;

        /**
         * ServerFrame error.
         * @member {fh.ErrorFrame.$Properties|null|undefined} error
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.error = null;

        /**
         * ServerFrame presence.
         * @member {fh.PresenceUpdate.$Properties|null|undefined} presence
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.presence = null;

        /**
         * ServerFrame botMessage.
         * @member {fh.BotMessageDelivery.$Properties|null|undefined} botMessage
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.botMessage = null;

        /**
         * ServerFrame channelPost.
         * @member {fh.ChannelPostDelivery.$Properties|null|undefined} channelPost
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.channelPost = null;

        /**
         * ServerFrame typing.
         * @member {fh.TypingDelivery.$Properties|null|undefined} typing
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.typing = null;

        /**
         * ServerFrame readReceipt.
         * @member {fh.ReadReceiptDelivery.$Properties|null|undefined} readReceipt
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.readReceipt = null;

        /**
         * ServerFrame conversationUpdated.
         * @member {fh.ConversationUpdatedDelivery.$Properties|null|undefined} conversationUpdated
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.conversationUpdated = null;

        /**
         * ServerFrame historyRequestRelay.
         * @member {fh.HistoryRequestRelay.$Properties|null|undefined} historyRequestRelay
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.historyRequestRelay = null;

        /**
         * ServerFrame nudge.
         * @member {fh.NudgeDelivery.$Properties|null|undefined} nudge
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.nudge = null;

        /**
         * ServerFrame nudgeResult.
         * @member {fh.NudgeResult.$Properties|null|undefined} nudgeResult
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.nudgeResult = null;

        /**
         * ServerFrame conversationExpired.
         * @member {fh.ConversationExpiredDelivery.$Properties|null|undefined} conversationExpired
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.conversationExpired = null;

        /**
         * ServerFrame scheduledCreated.
         * @member {fh.ScheduledEnvelopeCreated.$Properties|null|undefined} scheduledCreated
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.scheduledCreated = null;

        /**
         * ServerFrame scheduledCancelled.
         * @member {fh.ScheduledEnvelopeCancelled.$Properties|null|undefined} scheduledCancelled
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.scheduledCancelled = null;

        /**
         * ServerFrame foldersUpdated.
         * @member {fh.FoldersUpdated.$Properties|null|undefined} foldersUpdated
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.foldersUpdated = null;

        /**
         * ServerFrame callSignal.
         * @member {fh.CallSignal.$Properties|null|undefined} callSignal
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.callSignal = null;

        /**
         * ServerFrame botMessageEdited.
         * @member {fh.BotMessageEdited.$Properties|null|undefined} botMessageEdited
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.botMessageEdited = null;

        /**
         * ServerFrame botMessageDeleted.
         * @member {fh.BotMessageDeleted.$Properties|null|undefined} botMessageDeleted
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.botMessageDeleted = null;

        /**
         * ServerFrame botCallbackAnswered.
         * @member {fh.BotCallbackAnswered.$Properties|null|undefined} botCallbackAnswered
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.botCallbackAnswered = null;

        /**
         * ServerFrame pollUpdated.
         * @member {fh.PollUpdated.$Properties|null|undefined} pollUpdated
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.pollUpdated = null;

        /**
         * ServerFrame pollDeleted.
         * @member {fh.PollDeleted.$Properties|null|undefined} pollDeleted
         * @memberof fh.ServerFrame
         * @instance
         */
        ServerFrame.prototype.pollDeleted = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        /**
         * ServerFrame kind.
         * @member {"hello"|"delivery"|"receipt"|"pong"|"error"|"presence"|"botMessage"|"channelPost"|"typing"|"readReceipt"|"conversationUpdated"|"historyRequestRelay"|"nudge"|"nudgeResult"|"conversationExpired"|"scheduledCreated"|"scheduledCancelled"|"foldersUpdated"|"callSignal"|"botMessageEdited"|"botMessageDeleted"|"botCallbackAnswered"|"pollUpdated"|"pollDeleted"|undefined} kind
         * @memberof fh.ServerFrame
         * @instance
         */
        $Object.defineProperty(ServerFrame.prototype, "kind", {
            get: $util.oneOfGetter($oneOfFields = ["hello", "delivery", "receipt", "pong", "error", "presence", "botMessage", "channelPost", "typing", "readReceipt", "conversationUpdated", "historyRequestRelay", "nudge", "nudgeResult", "conversationExpired", "scheduledCreated", "scheduledCancelled", "foldersUpdated", "callSignal", "botMessageEdited", "botMessageDeleted", "botCallbackAnswered", "pollUpdated", "pollDeleted"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ServerFrame instance using the specified properties.
         * @function create
         * @memberof fh.ServerFrame
         * @static
         * @param {fh.ServerFrame.$Properties=} [properties] Properties to set
         * @returns {fh.ServerFrame} ServerFrame instance
         * @type {{
         *   (properties: fh.ServerFrame.$Shape): fh.ServerFrame & fh.ServerFrame.$Shape;
         *   (properties?: fh.ServerFrame.$Properties): fh.ServerFrame;
         * }}
         */
        ServerFrame.create = function(properties) {
            return new ServerFrame(properties);
        };

        /**
         * Encodes the specified ServerFrame message. Does not implicitly {@link fh.ServerFrame.verify|verify} messages.
         * @function encode
         * @memberof fh.ServerFrame
         * @static
         * @param {fh.ServerFrame.$Properties} message ServerFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ServerFrame.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.hello != null && $Object.hasOwnProperty.call(message, "hello"))
                $root.fh.ServerHello.encode(message.hello, writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.delivery != null && $Object.hasOwnProperty.call(message, "delivery"))
                $root.fh.EnvelopeDelivery.encode(message.delivery, writer.uint32(/* id 2, wireType 2 =*/18).fork(), _depth + 1).ldelim();
            if (message.receipt != null && $Object.hasOwnProperty.call(message, "receipt"))
                $root.fh.EnvelopeAck.encode(message.receipt, writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.pong != null && $Object.hasOwnProperty.call(message, "pong"))
                $root.fh.Pong.encode(message.pong, writer.uint32(/* id 4, wireType 2 =*/34).fork(), _depth + 1).ldelim();
            if (message.error != null && $Object.hasOwnProperty.call(message, "error"))
                $root.fh.ErrorFrame.encode(message.error, writer.uint32(/* id 5, wireType 2 =*/42).fork(), _depth + 1).ldelim();
            if (message.presence != null && $Object.hasOwnProperty.call(message, "presence"))
                $root.fh.PresenceUpdate.encode(message.presence, writer.uint32(/* id 6, wireType 2 =*/50).fork(), _depth + 1).ldelim();
            if (message.botMessage != null && $Object.hasOwnProperty.call(message, "botMessage"))
                $root.fh.BotMessageDelivery.encode(message.botMessage, writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.channelPost != null && $Object.hasOwnProperty.call(message, "channelPost"))
                $root.fh.ChannelPostDelivery.encode(message.channelPost, writer.uint32(/* id 8, wireType 2 =*/66).fork(), _depth + 1).ldelim();
            if (message.typing != null && $Object.hasOwnProperty.call(message, "typing"))
                $root.fh.TypingDelivery.encode(message.typing, writer.uint32(/* id 9, wireType 2 =*/74).fork(), _depth + 1).ldelim();
            if (message.readReceipt != null && $Object.hasOwnProperty.call(message, "readReceipt"))
                $root.fh.ReadReceiptDelivery.encode(message.readReceipt, writer.uint32(/* id 10, wireType 2 =*/82).fork(), _depth + 1).ldelim();
            if (message.conversationUpdated != null && $Object.hasOwnProperty.call(message, "conversationUpdated"))
                $root.fh.ConversationUpdatedDelivery.encode(message.conversationUpdated, writer.uint32(/* id 11, wireType 2 =*/90).fork(), _depth + 1).ldelim();
            if (message.historyRequestRelay != null && $Object.hasOwnProperty.call(message, "historyRequestRelay"))
                $root.fh.HistoryRequestRelay.encode(message.historyRequestRelay, writer.uint32(/* id 12, wireType 2 =*/98).fork(), _depth + 1).ldelim();
            if (message.nudge != null && $Object.hasOwnProperty.call(message, "nudge"))
                $root.fh.NudgeDelivery.encode(message.nudge, writer.uint32(/* id 13, wireType 2 =*/106).fork(), _depth + 1).ldelim();
            if (message.nudgeResult != null && $Object.hasOwnProperty.call(message, "nudgeResult"))
                $root.fh.NudgeResult.encode(message.nudgeResult, writer.uint32(/* id 14, wireType 2 =*/114).fork(), _depth + 1).ldelim();
            if (message.conversationExpired != null && $Object.hasOwnProperty.call(message, "conversationExpired"))
                $root.fh.ConversationExpiredDelivery.encode(message.conversationExpired, writer.uint32(/* id 15, wireType 2 =*/122).fork(), _depth + 1).ldelim();
            if (message.scheduledCreated != null && $Object.hasOwnProperty.call(message, "scheduledCreated"))
                $root.fh.ScheduledEnvelopeCreated.encode(message.scheduledCreated, writer.uint32(/* id 16, wireType 2 =*/130).fork(), _depth + 1).ldelim();
            if (message.scheduledCancelled != null && $Object.hasOwnProperty.call(message, "scheduledCancelled"))
                $root.fh.ScheduledEnvelopeCancelled.encode(message.scheduledCancelled, writer.uint32(/* id 17, wireType 2 =*/138).fork(), _depth + 1).ldelim();
            if (message.foldersUpdated != null && $Object.hasOwnProperty.call(message, "foldersUpdated"))
                $root.fh.FoldersUpdated.encode(message.foldersUpdated, writer.uint32(/* id 18, wireType 2 =*/146).fork(), _depth + 1).ldelim();
            if (message.callSignal != null && $Object.hasOwnProperty.call(message, "callSignal"))
                $root.fh.CallSignal.encode(message.callSignal, writer.uint32(/* id 19, wireType 2 =*/154).fork(), _depth + 1).ldelim();
            if (message.botMessageEdited != null && $Object.hasOwnProperty.call(message, "botMessageEdited"))
                $root.fh.BotMessageEdited.encode(message.botMessageEdited, writer.uint32(/* id 20, wireType 2 =*/162).fork(), _depth + 1).ldelim();
            if (message.botMessageDeleted != null && $Object.hasOwnProperty.call(message, "botMessageDeleted"))
                $root.fh.BotMessageDeleted.encode(message.botMessageDeleted, writer.uint32(/* id 21, wireType 2 =*/170).fork(), _depth + 1).ldelim();
            if (message.botCallbackAnswered != null && $Object.hasOwnProperty.call(message, "botCallbackAnswered"))
                $root.fh.BotCallbackAnswered.encode(message.botCallbackAnswered, writer.uint32(/* id 22, wireType 2 =*/178).fork(), _depth + 1).ldelim();
            if (message.pollUpdated != null && $Object.hasOwnProperty.call(message, "pollUpdated"))
                $root.fh.PollUpdated.encode(message.pollUpdated, writer.uint32(/* id 23, wireType 2 =*/186).fork(), _depth + 1).ldelim();
            if (message.pollDeleted != null && $Object.hasOwnProperty.call(message, "pollDeleted"))
                $root.fh.PollDeleted.encode(message.pollDeleted, writer.uint32(/* id 24, wireType 2 =*/194).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ServerFrame message, length delimited. Does not implicitly {@link fh.ServerFrame.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ServerFrame
         * @static
         * @param {fh.ServerFrame.$Properties} message ServerFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ServerFrame.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ServerFrame message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ServerFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ServerFrame & fh.ServerFrame.$Shape} ServerFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ServerFrame.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ServerFrame();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        message.hello = $root.fh.ServerHello.decode(reader, reader.uint32(), $undefined, _depth + 1, message.hello);
                        message.kind = "hello";
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.delivery = $root.fh.EnvelopeDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.delivery);
                        message.kind = "delivery";
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.receipt = $root.fh.EnvelopeAck.decode(reader, reader.uint32(), $undefined, _depth + 1, message.receipt);
                        message.kind = "receipt";
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.pong = $root.fh.Pong.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pong);
                        message.kind = "pong";
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.error = $root.fh.ErrorFrame.decode(reader, reader.uint32(), $undefined, _depth + 1, message.error);
                        message.kind = "error";
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.presence = $root.fh.PresenceUpdate.decode(reader, reader.uint32(), $undefined, _depth + 1, message.presence);
                        message.kind = "presence";
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.botMessage = $root.fh.BotMessageDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.botMessage);
                        message.kind = "botMessage";
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        message.channelPost = $root.fh.ChannelPostDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.channelPost);
                        message.kind = "channelPost";
                        continue;
                    }
                case 9: {
                        if (wireType !== 2)
                            break;
                        message.typing = $root.fh.TypingDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.typing);
                        message.kind = "typing";
                        continue;
                    }
                case 10: {
                        if (wireType !== 2)
                            break;
                        message.readReceipt = $root.fh.ReadReceiptDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.readReceipt);
                        message.kind = "readReceipt";
                        continue;
                    }
                case 11: {
                        if (wireType !== 2)
                            break;
                        message.conversationUpdated = $root.fh.ConversationUpdatedDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.conversationUpdated);
                        message.kind = "conversationUpdated";
                        continue;
                    }
                case 12: {
                        if (wireType !== 2)
                            break;
                        message.historyRequestRelay = $root.fh.HistoryRequestRelay.decode(reader, reader.uint32(), $undefined, _depth + 1, message.historyRequestRelay);
                        message.kind = "historyRequestRelay";
                        continue;
                    }
                case 13: {
                        if (wireType !== 2)
                            break;
                        message.nudge = $root.fh.NudgeDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.nudge);
                        message.kind = "nudge";
                        continue;
                    }
                case 14: {
                        if (wireType !== 2)
                            break;
                        message.nudgeResult = $root.fh.NudgeResult.decode(reader, reader.uint32(), $undefined, _depth + 1, message.nudgeResult);
                        message.kind = "nudgeResult";
                        continue;
                    }
                case 15: {
                        if (wireType !== 2)
                            break;
                        message.conversationExpired = $root.fh.ConversationExpiredDelivery.decode(reader, reader.uint32(), $undefined, _depth + 1, message.conversationExpired);
                        message.kind = "conversationExpired";
                        continue;
                    }
                case 16: {
                        if (wireType !== 2)
                            break;
                        message.scheduledCreated = $root.fh.ScheduledEnvelopeCreated.decode(reader, reader.uint32(), $undefined, _depth + 1, message.scheduledCreated);
                        message.kind = "scheduledCreated";
                        continue;
                    }
                case 17: {
                        if (wireType !== 2)
                            break;
                        message.scheduledCancelled = $root.fh.ScheduledEnvelopeCancelled.decode(reader, reader.uint32(), $undefined, _depth + 1, message.scheduledCancelled);
                        message.kind = "scheduledCancelled";
                        continue;
                    }
                case 18: {
                        if (wireType !== 2)
                            break;
                        message.foldersUpdated = $root.fh.FoldersUpdated.decode(reader, reader.uint32(), $undefined, _depth + 1, message.foldersUpdated);
                        message.kind = "foldersUpdated";
                        continue;
                    }
                case 19: {
                        if (wireType !== 2)
                            break;
                        message.callSignal = $root.fh.CallSignal.decode(reader, reader.uint32(), $undefined, _depth + 1, message.callSignal);
                        message.kind = "callSignal";
                        continue;
                    }
                case 20: {
                        if (wireType !== 2)
                            break;
                        message.botMessageEdited = $root.fh.BotMessageEdited.decode(reader, reader.uint32(), $undefined, _depth + 1, message.botMessageEdited);
                        message.kind = "botMessageEdited";
                        continue;
                    }
                case 21: {
                        if (wireType !== 2)
                            break;
                        message.botMessageDeleted = $root.fh.BotMessageDeleted.decode(reader, reader.uint32(), $undefined, _depth + 1, message.botMessageDeleted);
                        message.kind = "botMessageDeleted";
                        continue;
                    }
                case 22: {
                        if (wireType !== 2)
                            break;
                        message.botCallbackAnswered = $root.fh.BotCallbackAnswered.decode(reader, reader.uint32(), $undefined, _depth + 1, message.botCallbackAnswered);
                        message.kind = "botCallbackAnswered";
                        continue;
                    }
                case 23: {
                        if (wireType !== 2)
                            break;
                        message.pollUpdated = $root.fh.PollUpdated.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pollUpdated);
                        message.kind = "pollUpdated";
                        continue;
                    }
                case 24: {
                        if (wireType !== 2)
                            break;
                        message.pollDeleted = $root.fh.PollDeleted.decode(reader, reader.uint32(), $undefined, _depth + 1, message.pollDeleted);
                        message.kind = "pollDeleted";
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ServerFrame message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ServerFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ServerFrame & fh.ServerFrame.$Shape} ServerFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ServerFrame.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ServerFrame message.
         * @function verify
         * @memberof fh.ServerFrame
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ServerFrame.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.hello != null && $Object.hasOwnProperty.call(message, "hello")) {
                properties.kind = 1;
                {
                    let error = $root.fh.ServerHello.verify(message.hello, _depth + 1);
                    if (error)
                        return "hello." + error;
                }
            }
            if (message.delivery != null && $Object.hasOwnProperty.call(message, "delivery")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.EnvelopeDelivery.verify(message.delivery, _depth + 1);
                    if (error)
                        return "delivery." + error;
                }
            }
            if (message.receipt != null && $Object.hasOwnProperty.call(message, "receipt")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.EnvelopeAck.verify(message.receipt, _depth + 1);
                    if (error)
                        return "receipt." + error;
                }
            }
            if (message.pong != null && $Object.hasOwnProperty.call(message, "pong")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.Pong.verify(message.pong, _depth + 1);
                    if (error)
                        return "pong." + error;
                }
            }
            if (message.error != null && $Object.hasOwnProperty.call(message, "error")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ErrorFrame.verify(message.error, _depth + 1);
                    if (error)
                        return "error." + error;
                }
            }
            if (message.presence != null && $Object.hasOwnProperty.call(message, "presence")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.PresenceUpdate.verify(message.presence, _depth + 1);
                    if (error)
                        return "presence." + error;
                }
            }
            if (message.botMessage != null && $Object.hasOwnProperty.call(message, "botMessage")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.BotMessageDelivery.verify(message.botMessage, _depth + 1);
                    if (error)
                        return "botMessage." + error;
                }
            }
            if (message.channelPost != null && $Object.hasOwnProperty.call(message, "channelPost")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ChannelPostDelivery.verify(message.channelPost, _depth + 1);
                    if (error)
                        return "channelPost." + error;
                }
            }
            if (message.typing != null && $Object.hasOwnProperty.call(message, "typing")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.TypingDelivery.verify(message.typing, _depth + 1);
                    if (error)
                        return "typing." + error;
                }
            }
            if (message.readReceipt != null && $Object.hasOwnProperty.call(message, "readReceipt")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ReadReceiptDelivery.verify(message.readReceipt, _depth + 1);
                    if (error)
                        return "readReceipt." + error;
                }
            }
            if (message.conversationUpdated != null && $Object.hasOwnProperty.call(message, "conversationUpdated")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ConversationUpdatedDelivery.verify(message.conversationUpdated, _depth + 1);
                    if (error)
                        return "conversationUpdated." + error;
                }
            }
            if (message.historyRequestRelay != null && $Object.hasOwnProperty.call(message, "historyRequestRelay")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.HistoryRequestRelay.verify(message.historyRequestRelay, _depth + 1);
                    if (error)
                        return "historyRequestRelay." + error;
                }
            }
            if (message.nudge != null && $Object.hasOwnProperty.call(message, "nudge")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.NudgeDelivery.verify(message.nudge, _depth + 1);
                    if (error)
                        return "nudge." + error;
                }
            }
            if (message.nudgeResult != null && $Object.hasOwnProperty.call(message, "nudgeResult")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.NudgeResult.verify(message.nudgeResult, _depth + 1);
                    if (error)
                        return "nudgeResult." + error;
                }
            }
            if (message.conversationExpired != null && $Object.hasOwnProperty.call(message, "conversationExpired")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ConversationExpiredDelivery.verify(message.conversationExpired, _depth + 1);
                    if (error)
                        return "conversationExpired." + error;
                }
            }
            if (message.scheduledCreated != null && $Object.hasOwnProperty.call(message, "scheduledCreated")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ScheduledEnvelopeCreated.verify(message.scheduledCreated, _depth + 1);
                    if (error)
                        return "scheduledCreated." + error;
                }
            }
            if (message.scheduledCancelled != null && $Object.hasOwnProperty.call(message, "scheduledCancelled")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.ScheduledEnvelopeCancelled.verify(message.scheduledCancelled, _depth + 1);
                    if (error)
                        return "scheduledCancelled." + error;
                }
            }
            if (message.foldersUpdated != null && $Object.hasOwnProperty.call(message, "foldersUpdated")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.FoldersUpdated.verify(message.foldersUpdated, _depth + 1);
                    if (error)
                        return "foldersUpdated." + error;
                }
            }
            if (message.callSignal != null && $Object.hasOwnProperty.call(message, "callSignal")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.CallSignal.verify(message.callSignal, _depth + 1);
                    if (error)
                        return "callSignal." + error;
                }
            }
            if (message.botMessageEdited != null && $Object.hasOwnProperty.call(message, "botMessageEdited")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.BotMessageEdited.verify(message.botMessageEdited, _depth + 1);
                    if (error)
                        return "botMessageEdited." + error;
                }
            }
            if (message.botMessageDeleted != null && $Object.hasOwnProperty.call(message, "botMessageDeleted")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.BotMessageDeleted.verify(message.botMessageDeleted, _depth + 1);
                    if (error)
                        return "botMessageDeleted." + error;
                }
            }
            if (message.botCallbackAnswered != null && $Object.hasOwnProperty.call(message, "botCallbackAnswered")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.BotCallbackAnswered.verify(message.botCallbackAnswered, _depth + 1);
                    if (error)
                        return "botCallbackAnswered." + error;
                }
            }
            if (message.pollUpdated != null && $Object.hasOwnProperty.call(message, "pollUpdated")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.PollUpdated.verify(message.pollUpdated, _depth + 1);
                    if (error)
                        return "pollUpdated." + error;
                }
            }
            if (message.pollDeleted != null && $Object.hasOwnProperty.call(message, "pollDeleted")) {
                if (properties.kind === 1)
                    return "kind: multiple values";
                properties.kind = 1;
                {
                    let error = $root.fh.PollDeleted.verify(message.pollDeleted, _depth + 1);
                    if (error)
                        return "pollDeleted." + error;
                }
            }
            return null;
        };

        /**
         * Creates a ServerFrame message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ServerFrame
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ServerFrame} ServerFrame
         */
        ServerFrame.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ServerFrame)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ServerFrame: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ServerFrame();
            if (object.hello != null) {
                if (!$util.isObject(object.hello))
                    throw $TypeError(".fh.ServerFrame.hello: object expected");
                message.hello = $root.fh.ServerHello.fromObject(object.hello, _depth + 1);
            }
            if (object.delivery != null) {
                if (!$util.isObject(object.delivery))
                    throw $TypeError(".fh.ServerFrame.delivery: object expected");
                message.delivery = $root.fh.EnvelopeDelivery.fromObject(object.delivery, _depth + 1);
            }
            if (object.receipt != null) {
                if (!$util.isObject(object.receipt))
                    throw $TypeError(".fh.ServerFrame.receipt: object expected");
                message.receipt = $root.fh.EnvelopeAck.fromObject(object.receipt, _depth + 1);
            }
            if (object.pong != null) {
                if (!$util.isObject(object.pong))
                    throw $TypeError(".fh.ServerFrame.pong: object expected");
                message.pong = $root.fh.Pong.fromObject(object.pong, _depth + 1);
            }
            if (object.error != null) {
                if (!$util.isObject(object.error))
                    throw $TypeError(".fh.ServerFrame.error: object expected");
                message.error = $root.fh.ErrorFrame.fromObject(object.error, _depth + 1);
            }
            if (object.presence != null) {
                if (!$util.isObject(object.presence))
                    throw $TypeError(".fh.ServerFrame.presence: object expected");
                message.presence = $root.fh.PresenceUpdate.fromObject(object.presence, _depth + 1);
            }
            if (object.botMessage != null) {
                if (!$util.isObject(object.botMessage))
                    throw $TypeError(".fh.ServerFrame.botMessage: object expected");
                message.botMessage = $root.fh.BotMessageDelivery.fromObject(object.botMessage, _depth + 1);
            }
            if (object.channelPost != null) {
                if (!$util.isObject(object.channelPost))
                    throw $TypeError(".fh.ServerFrame.channelPost: object expected");
                message.channelPost = $root.fh.ChannelPostDelivery.fromObject(object.channelPost, _depth + 1);
            }
            if (object.typing != null) {
                if (!$util.isObject(object.typing))
                    throw $TypeError(".fh.ServerFrame.typing: object expected");
                message.typing = $root.fh.TypingDelivery.fromObject(object.typing, _depth + 1);
            }
            if (object.readReceipt != null) {
                if (!$util.isObject(object.readReceipt))
                    throw $TypeError(".fh.ServerFrame.readReceipt: object expected");
                message.readReceipt = $root.fh.ReadReceiptDelivery.fromObject(object.readReceipt, _depth + 1);
            }
            if (object.conversationUpdated != null) {
                if (!$util.isObject(object.conversationUpdated))
                    throw $TypeError(".fh.ServerFrame.conversationUpdated: object expected");
                message.conversationUpdated = $root.fh.ConversationUpdatedDelivery.fromObject(object.conversationUpdated, _depth + 1);
            }
            if (object.historyRequestRelay != null) {
                if (!$util.isObject(object.historyRequestRelay))
                    throw $TypeError(".fh.ServerFrame.historyRequestRelay: object expected");
                message.historyRequestRelay = $root.fh.HistoryRequestRelay.fromObject(object.historyRequestRelay, _depth + 1);
            }
            if (object.nudge != null) {
                if (!$util.isObject(object.nudge))
                    throw $TypeError(".fh.ServerFrame.nudge: object expected");
                message.nudge = $root.fh.NudgeDelivery.fromObject(object.nudge, _depth + 1);
            }
            if (object.nudgeResult != null) {
                if (!$util.isObject(object.nudgeResult))
                    throw $TypeError(".fh.ServerFrame.nudgeResult: object expected");
                message.nudgeResult = $root.fh.NudgeResult.fromObject(object.nudgeResult, _depth + 1);
            }
            if (object.conversationExpired != null) {
                if (!$util.isObject(object.conversationExpired))
                    throw $TypeError(".fh.ServerFrame.conversationExpired: object expected");
                message.conversationExpired = $root.fh.ConversationExpiredDelivery.fromObject(object.conversationExpired, _depth + 1);
            }
            if (object.scheduledCreated != null) {
                if (!$util.isObject(object.scheduledCreated))
                    throw $TypeError(".fh.ServerFrame.scheduledCreated: object expected");
                message.scheduledCreated = $root.fh.ScheduledEnvelopeCreated.fromObject(object.scheduledCreated, _depth + 1);
            }
            if (object.scheduledCancelled != null) {
                if (!$util.isObject(object.scheduledCancelled))
                    throw $TypeError(".fh.ServerFrame.scheduledCancelled: object expected");
                message.scheduledCancelled = $root.fh.ScheduledEnvelopeCancelled.fromObject(object.scheduledCancelled, _depth + 1);
            }
            if (object.foldersUpdated != null) {
                if (!$util.isObject(object.foldersUpdated))
                    throw $TypeError(".fh.ServerFrame.foldersUpdated: object expected");
                message.foldersUpdated = $root.fh.FoldersUpdated.fromObject(object.foldersUpdated, _depth + 1);
            }
            if (object.callSignal != null) {
                if (!$util.isObject(object.callSignal))
                    throw $TypeError(".fh.ServerFrame.callSignal: object expected");
                message.callSignal = $root.fh.CallSignal.fromObject(object.callSignal, _depth + 1);
            }
            if (object.botMessageEdited != null) {
                if (!$util.isObject(object.botMessageEdited))
                    throw $TypeError(".fh.ServerFrame.botMessageEdited: object expected");
                message.botMessageEdited = $root.fh.BotMessageEdited.fromObject(object.botMessageEdited, _depth + 1);
            }
            if (object.botMessageDeleted != null) {
                if (!$util.isObject(object.botMessageDeleted))
                    throw $TypeError(".fh.ServerFrame.botMessageDeleted: object expected");
                message.botMessageDeleted = $root.fh.BotMessageDeleted.fromObject(object.botMessageDeleted, _depth + 1);
            }
            if (object.botCallbackAnswered != null) {
                if (!$util.isObject(object.botCallbackAnswered))
                    throw $TypeError(".fh.ServerFrame.botCallbackAnswered: object expected");
                message.botCallbackAnswered = $root.fh.BotCallbackAnswered.fromObject(object.botCallbackAnswered, _depth + 1);
            }
            if (object.pollUpdated != null) {
                if (!$util.isObject(object.pollUpdated))
                    throw $TypeError(".fh.ServerFrame.pollUpdated: object expected");
                message.pollUpdated = $root.fh.PollUpdated.fromObject(object.pollUpdated, _depth + 1);
            }
            if (object.pollDeleted != null) {
                if (!$util.isObject(object.pollDeleted))
                    throw $TypeError(".fh.ServerFrame.pollDeleted: object expected");
                message.pollDeleted = $root.fh.PollDeleted.fromObject(object.pollDeleted, _depth + 1);
            }
            return message;
        };

        /**
         * Creates a plain object from a ServerFrame message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ServerFrame
         * @static
         * @param {fh.ServerFrame} message ServerFrame
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ServerFrame.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (message.hello != null && $Object.hasOwnProperty.call(message, "hello")) {
                object.hello = $root.fh.ServerHello.toObject(message.hello, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "hello";
            }
            if (message.delivery != null && $Object.hasOwnProperty.call(message, "delivery")) {
                object.delivery = $root.fh.EnvelopeDelivery.toObject(message.delivery, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "delivery";
            }
            if (message.receipt != null && $Object.hasOwnProperty.call(message, "receipt")) {
                object.receipt = $root.fh.EnvelopeAck.toObject(message.receipt, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "receipt";
            }
            if (message.pong != null && $Object.hasOwnProperty.call(message, "pong")) {
                object.pong = $root.fh.Pong.toObject(message.pong, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "pong";
            }
            if (message.error != null && $Object.hasOwnProperty.call(message, "error")) {
                object.error = $root.fh.ErrorFrame.toObject(message.error, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "error";
            }
            if (message.presence != null && $Object.hasOwnProperty.call(message, "presence")) {
                object.presence = $root.fh.PresenceUpdate.toObject(message.presence, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "presence";
            }
            if (message.botMessage != null && $Object.hasOwnProperty.call(message, "botMessage")) {
                object.botMessage = $root.fh.BotMessageDelivery.toObject(message.botMessage, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "botMessage";
            }
            if (message.channelPost != null && $Object.hasOwnProperty.call(message, "channelPost")) {
                object.channelPost = $root.fh.ChannelPostDelivery.toObject(message.channelPost, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "channelPost";
            }
            if (message.typing != null && $Object.hasOwnProperty.call(message, "typing")) {
                object.typing = $root.fh.TypingDelivery.toObject(message.typing, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "typing";
            }
            if (message.readReceipt != null && $Object.hasOwnProperty.call(message, "readReceipt")) {
                object.readReceipt = $root.fh.ReadReceiptDelivery.toObject(message.readReceipt, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "readReceipt";
            }
            if (message.conversationUpdated != null && $Object.hasOwnProperty.call(message, "conversationUpdated")) {
                object.conversationUpdated = $root.fh.ConversationUpdatedDelivery.toObject(message.conversationUpdated, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "conversationUpdated";
            }
            if (message.historyRequestRelay != null && $Object.hasOwnProperty.call(message, "historyRequestRelay")) {
                object.historyRequestRelay = $root.fh.HistoryRequestRelay.toObject(message.historyRequestRelay, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "historyRequestRelay";
            }
            if (message.nudge != null && $Object.hasOwnProperty.call(message, "nudge")) {
                object.nudge = $root.fh.NudgeDelivery.toObject(message.nudge, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "nudge";
            }
            if (message.nudgeResult != null && $Object.hasOwnProperty.call(message, "nudgeResult")) {
                object.nudgeResult = $root.fh.NudgeResult.toObject(message.nudgeResult, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "nudgeResult";
            }
            if (message.conversationExpired != null && $Object.hasOwnProperty.call(message, "conversationExpired")) {
                object.conversationExpired = $root.fh.ConversationExpiredDelivery.toObject(message.conversationExpired, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "conversationExpired";
            }
            if (message.scheduledCreated != null && $Object.hasOwnProperty.call(message, "scheduledCreated")) {
                object.scheduledCreated = $root.fh.ScheduledEnvelopeCreated.toObject(message.scheduledCreated, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "scheduledCreated";
            }
            if (message.scheduledCancelled != null && $Object.hasOwnProperty.call(message, "scheduledCancelled")) {
                object.scheduledCancelled = $root.fh.ScheduledEnvelopeCancelled.toObject(message.scheduledCancelled, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "scheduledCancelled";
            }
            if (message.foldersUpdated != null && $Object.hasOwnProperty.call(message, "foldersUpdated")) {
                object.foldersUpdated = $root.fh.FoldersUpdated.toObject(message.foldersUpdated, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "foldersUpdated";
            }
            if (message.callSignal != null && $Object.hasOwnProperty.call(message, "callSignal")) {
                object.callSignal = $root.fh.CallSignal.toObject(message.callSignal, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "callSignal";
            }
            if (message.botMessageEdited != null && $Object.hasOwnProperty.call(message, "botMessageEdited")) {
                object.botMessageEdited = $root.fh.BotMessageEdited.toObject(message.botMessageEdited, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "botMessageEdited";
            }
            if (message.botMessageDeleted != null && $Object.hasOwnProperty.call(message, "botMessageDeleted")) {
                object.botMessageDeleted = $root.fh.BotMessageDeleted.toObject(message.botMessageDeleted, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "botMessageDeleted";
            }
            if (message.botCallbackAnswered != null && $Object.hasOwnProperty.call(message, "botCallbackAnswered")) {
                object.botCallbackAnswered = $root.fh.BotCallbackAnswered.toObject(message.botCallbackAnswered, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "botCallbackAnswered";
            }
            if (message.pollUpdated != null && $Object.hasOwnProperty.call(message, "pollUpdated")) {
                object.pollUpdated = $root.fh.PollUpdated.toObject(message.pollUpdated, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "pollUpdated";
            }
            if (message.pollDeleted != null && $Object.hasOwnProperty.call(message, "pollDeleted")) {
                object.pollDeleted = $root.fh.PollDeleted.toObject(message.pollDeleted, options, _depth + 1);
                if (options.oneofs)
                    object.kind = "pollDeleted";
            }
            return object;
        };

        /**
         * Converts this ServerFrame to JSON.
         * @function toJSON
         * @memberof fh.ServerFrame
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ServerFrame.prototype.toJSON = function() {
            return ServerFrame.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ServerFrame
         * @function getTypeUrl
         * @memberof fh.ServerFrame
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ServerFrame.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ServerFrame";
        };

        return ServerFrame;
    })();

    fh.ServerHello = (function() {

        /**
         * Properties of a ServerHello.
         * @typedef {Object} fh.ServerHello.$Properties
         * @property {string|null} [sessionId] ServerHello sessionId
         * @property {Uint8Array|null} [accountId] ServerHello accountId
         * @property {number|null} [deviceNumber] ServerHello deviceNumber
         * @property {number|Long|null} [serverTimestamp] ServerHello serverTimestamp
         * @property {number|null} [protocolMajor] ServerHello protocolMajor
         * @property {number|null} [protocolMinor] ServerHello protocolMinor
         * @property {number|null} [protocolPatch] ServerHello protocolPatch
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ServerHello.
         * @memberof fh
         * @interface IServerHello
         * @augments fh.ServerHello.$Properties
         * @deprecated Use fh.ServerHello.$Properties instead.
         */

        /**
         * Shape of a ServerHello.
         * @typedef {fh.ServerHello.$Properties} fh.ServerHello.$Shape
         */

        /**
         * Constructs a new ServerHello.
         * @memberof fh
         * @classdesc Represents a ServerHello.
         * @constructor
         * @param {fh.ServerHello.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ServerHello = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ServerHello sessionId.
         * @member {string} sessionId
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.sessionId = "";

        /**
         * ServerHello accountId.
         * @member {Uint8Array} accountId
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.accountId = $util.newBuffer([]);

        /**
         * ServerHello deviceNumber.
         * @member {number} deviceNumber
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.deviceNumber = 0;

        /**
         * ServerHello serverTimestamp.
         * @member {number|Long} serverTimestamp
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.serverTimestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * ServerHello protocolMajor.
         * @member {number} protocolMajor
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.protocolMajor = 0;

        /**
         * ServerHello protocolMinor.
         * @member {number} protocolMinor
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.protocolMinor = 0;

        /**
         * ServerHello protocolPatch.
         * @member {number} protocolPatch
         * @memberof fh.ServerHello
         * @instance
         */
        ServerHello.prototype.protocolPatch = 0;

        /**
         * Creates a new ServerHello instance using the specified properties.
         * @function create
         * @memberof fh.ServerHello
         * @static
         * @param {fh.ServerHello.$Properties=} [properties] Properties to set
         * @returns {fh.ServerHello} ServerHello instance
         * @type {{
         *   (properties: fh.ServerHello.$Shape): fh.ServerHello & fh.ServerHello.$Shape;
         *   (properties?: fh.ServerHello.$Properties): fh.ServerHello;
         * }}
         */
        ServerHello.create = function(properties) {
            return new ServerHello(properties);
        };

        /**
         * Encodes the specified ServerHello message. Does not implicitly {@link fh.ServerHello.verify|verify} messages.
         * @function encode
         * @memberof fh.ServerHello
         * @static
         * @param {fh.ServerHello.$Properties} message ServerHello message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ServerHello.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.sessionId != null && $Object.hasOwnProperty.call(message, "sessionId") && message.sessionId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.sessionId);
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId") && message.accountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.accountId);
            if (message.deviceNumber != null && $Object.hasOwnProperty.call(message, "deviceNumber") && message.deviceNumber !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.deviceNumber);
            if (message.serverTimestamp != null && $Object.hasOwnProperty.call(message, "serverTimestamp") && (typeof message.serverTimestamp === "object" ? message.serverTimestamp.low || message.serverTimestamp.high : message.serverTimestamp !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).uint64(message.serverTimestamp);
            if (message.protocolMajor != null && $Object.hasOwnProperty.call(message, "protocolMajor") && message.protocolMajor !== 0)
                writer.uint32(/* id 5, wireType 0 =*/40).uint32(message.protocolMajor);
            if (message.protocolMinor != null && $Object.hasOwnProperty.call(message, "protocolMinor") && message.protocolMinor !== 0)
                writer.uint32(/* id 6, wireType 0 =*/48).uint32(message.protocolMinor);
            if (message.protocolPatch != null && $Object.hasOwnProperty.call(message, "protocolPatch") && message.protocolPatch !== 0)
                writer.uint32(/* id 7, wireType 0 =*/56).uint32(message.protocolPatch);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ServerHello message, length delimited. Does not implicitly {@link fh.ServerHello.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ServerHello
         * @static
         * @param {fh.ServerHello.$Properties} message ServerHello message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ServerHello.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ServerHello message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ServerHello
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ServerHello & fh.ServerHello.$Shape} ServerHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ServerHello.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ServerHello();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.sessionId = value;
                        else
                            delete message.sessionId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.accountId = value;
                        else
                            delete message.accountId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.deviceNumber = value;
                        else
                            delete message.deviceNumber;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.serverTimestamp = value;
                        else
                            delete message.serverTimestamp;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.protocolMajor = value;
                        else
                            delete message.protocolMajor;
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.protocolMinor = value;
                        else
                            delete message.protocolMinor;
                        continue;
                    }
                case 7: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.protocolPatch = value;
                        else
                            delete message.protocolPatch;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ServerHello message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ServerHello
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ServerHello & fh.ServerHello.$Shape} ServerHello
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ServerHello.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ServerHello message.
         * @function verify
         * @memberof fh.ServerHello
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ServerHello.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.sessionId != null && $Object.hasOwnProperty.call(message, "sessionId"))
                if (!$util.isString(message.sessionId))
                    return "sessionId: string expected";
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                if (!(message.accountId && typeof message.accountId.length === "number" || $util.isString(message.accountId)))
                    return "accountId: buffer expected";
            if (message.deviceNumber != null && $Object.hasOwnProperty.call(message, "deviceNumber"))
                if (!$util.isInteger(message.deviceNumber))
                    return "deviceNumber: integer expected";
            if (message.serverTimestamp != null && $Object.hasOwnProperty.call(message, "serverTimestamp"))
                if (!$util.isInteger(message.serverTimestamp) && !(message.serverTimestamp && $util.isInteger(message.serverTimestamp.low) && $util.isInteger(message.serverTimestamp.high)))
                    return "serverTimestamp: integer|Long expected";
            if (message.protocolMajor != null && $Object.hasOwnProperty.call(message, "protocolMajor"))
                if (!$util.isInteger(message.protocolMajor))
                    return "protocolMajor: integer expected";
            if (message.protocolMinor != null && $Object.hasOwnProperty.call(message, "protocolMinor"))
                if (!$util.isInteger(message.protocolMinor))
                    return "protocolMinor: integer expected";
            if (message.protocolPatch != null && $Object.hasOwnProperty.call(message, "protocolPatch"))
                if (!$util.isInteger(message.protocolPatch))
                    return "protocolPatch: integer expected";
            return null;
        };

        /**
         * Creates a ServerHello message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ServerHello
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ServerHello} ServerHello
         */
        ServerHello.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ServerHello)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ServerHello: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ServerHello();
            if (object.sessionId != null)
                if (typeof object.sessionId !== "string" || object.sessionId.length)
                    message.sessionId = $String(object.sessionId);
            if (object.accountId != null)
                if (object.accountId.length)
                    if (typeof object.accountId === "string")
                        $util.base64.decode(object.accountId, message.accountId = $util.newBuffer($util.base64.length(object.accountId)), 0);
                    else if (object.accountId.length >= 0)
                        message.accountId = object.accountId;
            if (object.deviceNumber != null)
                if ($Number(object.deviceNumber) !== 0)
                    message.deviceNumber = object.deviceNumber >>> 0;
            if (object.serverTimestamp != null)
                if (typeof object.serverTimestamp === "object" ? object.serverTimestamp.low || object.serverTimestamp.high : $Number(object.serverTimestamp) !== 0)
                    if ($util.Long)
                        message.serverTimestamp = $util.Long.fromValue(object.serverTimestamp, true);
                    else if (typeof object.serverTimestamp === "string")
                        message.serverTimestamp = $parseInt(object.serverTimestamp, 10);
                    else if (typeof object.serverTimestamp === "number")
                        message.serverTimestamp = object.serverTimestamp;
                    else if (typeof object.serverTimestamp === "object")
                        message.serverTimestamp = new $util.LongBits(object.serverTimestamp.low >>> 0, object.serverTimestamp.high >>> 0).toNumber(true);
            if (object.protocolMajor != null)
                if ($Number(object.protocolMajor) !== 0)
                    message.protocolMajor = object.protocolMajor >>> 0;
            if (object.protocolMinor != null)
                if ($Number(object.protocolMinor) !== 0)
                    message.protocolMinor = object.protocolMinor >>> 0;
            if (object.protocolPatch != null)
                if ($Number(object.protocolPatch) !== 0)
                    message.protocolPatch = object.protocolPatch >>> 0;
            return message;
        };

        /**
         * Creates a plain object from a ServerHello message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ServerHello
         * @static
         * @param {fh.ServerHello} message ServerHello
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ServerHello.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.sessionId = "";
                if (options.bytes === $String)
                    object.accountId = "";
                else {
                    object.accountId = [];
                    if (options.bytes !== $Array)
                        object.accountId = $util.newBuffer(object.accountId);
                }
                object.deviceNumber = 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.serverTimestamp = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.serverTimestamp = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                object.protocolMajor = 0;
                object.protocolMinor = 0;
                object.protocolPatch = 0;
            }
            if (message.sessionId != null && $Object.hasOwnProperty.call(message, "sessionId"))
                object.sessionId = message.sessionId;
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = options.bytes === $String ? $util.base64.encode(message.accountId, 0, message.accountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.accountId) : message.accountId;
            if (message.deviceNumber != null && $Object.hasOwnProperty.call(message, "deviceNumber"))
                object.deviceNumber = message.deviceNumber;
            if (message.serverTimestamp != null && $Object.hasOwnProperty.call(message, "serverTimestamp"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.serverTimestamp = typeof message.serverTimestamp === "number" ? $BigInt(message.serverTimestamp) : $util.Long.fromBits(message.serverTimestamp.low >>> 0, message.serverTimestamp.high >>> 0, true).toBigInt();
                else if (typeof message.serverTimestamp === "number")
                    object.serverTimestamp = options.longs === $String ? $String(message.serverTimestamp) : message.serverTimestamp;
                else
                    object.serverTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.serverTimestamp) : options.longs === $Number ? new $util.LongBits(message.serverTimestamp.low >>> 0, message.serverTimestamp.high >>> 0).toNumber(true) : message.serverTimestamp;
            if (message.protocolMajor != null && $Object.hasOwnProperty.call(message, "protocolMajor"))
                object.protocolMajor = message.protocolMajor;
            if (message.protocolMinor != null && $Object.hasOwnProperty.call(message, "protocolMinor"))
                object.protocolMinor = message.protocolMinor;
            if (message.protocolPatch != null && $Object.hasOwnProperty.call(message, "protocolPatch"))
                object.protocolPatch = message.protocolPatch;
            return object;
        };

        /**
         * Converts this ServerHello to JSON.
         * @function toJSON
         * @memberof fh.ServerHello
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ServerHello.prototype.toJSON = function() {
            return ServerHello.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ServerHello
         * @function getTypeUrl
         * @memberof fh.ServerHello
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ServerHello.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ServerHello";
        };

        return ServerHello;
    })();

    fh.EnvelopeDelivery = (function() {

        /**
         * Properties of an EnvelopeDelivery.
         * @typedef {Object} fh.EnvelopeDelivery.$Properties
         * @property {Array.<fh.Envelope.$Properties>|null} [envelopes] EnvelopeDelivery envelopes
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an EnvelopeDelivery.
         * @memberof fh
         * @interface IEnvelopeDelivery
         * @augments fh.EnvelopeDelivery.$Properties
         * @deprecated Use fh.EnvelopeDelivery.$Properties instead.
         */

        /**
         * Shape of an EnvelopeDelivery.
         * @typedef {fh.EnvelopeDelivery.$Properties} fh.EnvelopeDelivery.$Shape
         */

        /**
         * Constructs a new EnvelopeDelivery.
         * @memberof fh
         * @classdesc Represents an EnvelopeDelivery.
         * @constructor
         * @param {fh.EnvelopeDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const EnvelopeDelivery = function (properties) {
            this.envelopes = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * EnvelopeDelivery envelopes.
         * @member {Array.<fh.Envelope.$Properties>} envelopes
         * @memberof fh.EnvelopeDelivery
         * @instance
         */
        EnvelopeDelivery.prototype.envelopes = $util.emptyArray;

        /**
         * Creates a new EnvelopeDelivery instance using the specified properties.
         * @function create
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {fh.EnvelopeDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.EnvelopeDelivery} EnvelopeDelivery instance
         * @type {{
         *   (properties: fh.EnvelopeDelivery.$Shape): fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape;
         *   (properties?: fh.EnvelopeDelivery.$Properties): fh.EnvelopeDelivery;
         * }}
         */
        EnvelopeDelivery.create = function(properties) {
            return new EnvelopeDelivery(properties);
        };

        /**
         * Encodes the specified EnvelopeDelivery message. Does not implicitly {@link fh.EnvelopeDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {fh.EnvelopeDelivery.$Properties} message EnvelopeDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EnvelopeDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.envelopes != null && message.envelopes.length)
                for (let i = 0; i < message.envelopes.length; ++i)
                    $root.fh.Envelope.encode(message.envelopes[i], writer.uint32(/* id 1, wireType 2 =*/10).fork(), _depth + 1).ldelim();
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified EnvelopeDelivery message, length delimited. Does not implicitly {@link fh.EnvelopeDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {fh.EnvelopeDelivery.$Properties} message EnvelopeDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        EnvelopeDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an EnvelopeDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape} EnvelopeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EnvelopeDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.EnvelopeDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if (!(message.envelopes && message.envelopes.length))
                            message.envelopes = [];
                        message.envelopes.push($root.fh.Envelope.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an EnvelopeDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.EnvelopeDelivery & fh.EnvelopeDelivery.$Shape} EnvelopeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        EnvelopeDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an EnvelopeDelivery message.
         * @function verify
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        EnvelopeDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.envelopes != null && $Object.hasOwnProperty.call(message, "envelopes")) {
                if (!$Array.isArray(message.envelopes))
                    return "envelopes: array expected";
                for (let i = 0; i < message.envelopes.length; ++i) {
                    let error = $root.fh.Envelope.verify(message.envelopes[i], _depth + 1);
                    if (error)
                        return "envelopes." + error;
                }
            }
            return null;
        };

        /**
         * Creates an EnvelopeDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.EnvelopeDelivery} EnvelopeDelivery
         */
        EnvelopeDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.EnvelopeDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.EnvelopeDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.EnvelopeDelivery();
            if (object.envelopes) {
                if (!$Array.isArray(object.envelopes))
                    throw $TypeError(".fh.EnvelopeDelivery.envelopes: array expected");
                message.envelopes = $Array(object.envelopes.length);
                for (let i = 0; i < object.envelopes.length; ++i) {
                    if (!$util.isObject(object.envelopes[i]))
                        throw $TypeError(".fh.EnvelopeDelivery.envelopes: object expected");
                    message.envelopes[i] = $root.fh.Envelope.fromObject(object.envelopes[i], _depth + 1);
                }
            }
            return message;
        };

        /**
         * Creates a plain object from an EnvelopeDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {fh.EnvelopeDelivery} message EnvelopeDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        EnvelopeDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.envelopes = [];
            if (message.envelopes && message.envelopes.length) {
                object.envelopes = $Array(message.envelopes.length);
                for (let j = 0; j < message.envelopes.length; ++j)
                    object.envelopes[j] = $root.fh.Envelope.toObject(message.envelopes[j], options, _depth + 1);
            }
            return object;
        };

        /**
         * Converts this EnvelopeDelivery to JSON.
         * @function toJSON
         * @memberof fh.EnvelopeDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        EnvelopeDelivery.prototype.toJSON = function() {
            return EnvelopeDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for EnvelopeDelivery
         * @function getTypeUrl
         * @memberof fh.EnvelopeDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        EnvelopeDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.EnvelopeDelivery";
        };

        return EnvelopeDelivery;
    })();

    fh.Pong = (function() {

        /**
         * Properties of a Pong.
         * @typedef {Object} fh.Pong.$Properties
         * @property {number|Long|null} [clientTimestamp] Pong clientTimestamp
         * @property {number|Long|null} [serverTimestamp] Pong serverTimestamp
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Pong.
         * @memberof fh
         * @interface IPong
         * @augments fh.Pong.$Properties
         * @deprecated Use fh.Pong.$Properties instead.
         */

        /**
         * Shape of a Pong.
         * @typedef {fh.Pong.$Properties} fh.Pong.$Shape
         */

        /**
         * Constructs a new Pong.
         * @memberof fh
         * @classdesc Represents a Pong.
         * @constructor
         * @param {fh.Pong.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Pong = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Pong clientTimestamp.
         * @member {number|Long} clientTimestamp
         * @memberof fh.Pong
         * @instance
         */
        Pong.prototype.clientTimestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Pong serverTimestamp.
         * @member {number|Long} serverTimestamp
         * @memberof fh.Pong
         * @instance
         */
        Pong.prototype.serverTimestamp = $util.Long ? $util.Long.fromBits(0,0,true) : 0;

        /**
         * Creates a new Pong instance using the specified properties.
         * @function create
         * @memberof fh.Pong
         * @static
         * @param {fh.Pong.$Properties=} [properties] Properties to set
         * @returns {fh.Pong} Pong instance
         * @type {{
         *   (properties: fh.Pong.$Shape): fh.Pong & fh.Pong.$Shape;
         *   (properties?: fh.Pong.$Properties): fh.Pong;
         * }}
         */
        Pong.create = function(properties) {
            return new Pong(properties);
        };

        /**
         * Encodes the specified Pong message. Does not implicitly {@link fh.Pong.verify|verify} messages.
         * @function encode
         * @memberof fh.Pong
         * @static
         * @param {fh.Pong.$Properties} message Pong message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Pong.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp") && (typeof message.clientTimestamp === "object" ? message.clientTimestamp.low || message.clientTimestamp.high : message.clientTimestamp !== 0))
                writer.uint32(/* id 1, wireType 0 =*/8).uint64(message.clientTimestamp);
            if (message.serverTimestamp != null && $Object.hasOwnProperty.call(message, "serverTimestamp") && (typeof message.serverTimestamp === "object" ? message.serverTimestamp.low || message.serverTimestamp.high : message.serverTimestamp !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).uint64(message.serverTimestamp);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Pong message, length delimited. Does not implicitly {@link fh.Pong.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.Pong
         * @static
         * @param {fh.Pong.$Properties} message Pong message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Pong.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Pong message from the specified reader or buffer.
         * @function decode
         * @memberof fh.Pong
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.Pong & fh.Pong.$Shape} Pong
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Pong.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.Pong();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.clientTimestamp = value;
                        else
                            delete message.clientTimestamp;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.uint64()) === "object" ? value.low || value.high : value !== 0)
                            message.serverTimestamp = value;
                        else
                            delete message.serverTimestamp;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a Pong message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.Pong
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.Pong & fh.Pong.$Shape} Pong
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Pong.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Pong message.
         * @function verify
         * @memberof fh.Pong
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Pong.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp"))
                if (!$util.isInteger(message.clientTimestamp) && !(message.clientTimestamp && $util.isInteger(message.clientTimestamp.low) && $util.isInteger(message.clientTimestamp.high)))
                    return "clientTimestamp: integer|Long expected";
            if (message.serverTimestamp != null && $Object.hasOwnProperty.call(message, "serverTimestamp"))
                if (!$util.isInteger(message.serverTimestamp) && !(message.serverTimestamp && $util.isInteger(message.serverTimestamp.low) && $util.isInteger(message.serverTimestamp.high)))
                    return "serverTimestamp: integer|Long expected";
            return null;
        };

        /**
         * Creates a Pong message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.Pong
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.Pong} Pong
         */
        Pong.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.Pong)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.Pong: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.Pong();
            if (object.clientTimestamp != null)
                if (typeof object.clientTimestamp === "object" ? object.clientTimestamp.low || object.clientTimestamp.high : $Number(object.clientTimestamp) !== 0)
                    if ($util.Long)
                        message.clientTimestamp = $util.Long.fromValue(object.clientTimestamp, true);
                    else if (typeof object.clientTimestamp === "string")
                        message.clientTimestamp = $parseInt(object.clientTimestamp, 10);
                    else if (typeof object.clientTimestamp === "number")
                        message.clientTimestamp = object.clientTimestamp;
                    else if (typeof object.clientTimestamp === "object")
                        message.clientTimestamp = new $util.LongBits(object.clientTimestamp.low >>> 0, object.clientTimestamp.high >>> 0).toNumber(true);
            if (object.serverTimestamp != null)
                if (typeof object.serverTimestamp === "object" ? object.serverTimestamp.low || object.serverTimestamp.high : $Number(object.serverTimestamp) !== 0)
                    if ($util.Long)
                        message.serverTimestamp = $util.Long.fromValue(object.serverTimestamp, true);
                    else if (typeof object.serverTimestamp === "string")
                        message.serverTimestamp = $parseInt(object.serverTimestamp, 10);
                    else if (typeof object.serverTimestamp === "number")
                        message.serverTimestamp = object.serverTimestamp;
                    else if (typeof object.serverTimestamp === "object")
                        message.serverTimestamp = new $util.LongBits(object.serverTimestamp.low >>> 0, object.serverTimestamp.high >>> 0).toNumber(true);
            return message;
        };

        /**
         * Creates a plain object from a Pong message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.Pong
         * @static
         * @param {fh.Pong} message Pong
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Pong.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.clientTimestamp = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.clientTimestamp = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, true);
                    object.serverTimestamp = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.serverTimestamp = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.clientTimestamp != null && $Object.hasOwnProperty.call(message, "clientTimestamp"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.clientTimestamp = typeof message.clientTimestamp === "number" ? $BigInt(message.clientTimestamp) : $util.Long.fromBits(message.clientTimestamp.low >>> 0, message.clientTimestamp.high >>> 0, true).toBigInt();
                else if (typeof message.clientTimestamp === "number")
                    object.clientTimestamp = options.longs === $String ? $String(message.clientTimestamp) : message.clientTimestamp;
                else
                    object.clientTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.clientTimestamp) : options.longs === $Number ? new $util.LongBits(message.clientTimestamp.low >>> 0, message.clientTimestamp.high >>> 0).toNumber(true) : message.clientTimestamp;
            if (message.serverTimestamp != null && $Object.hasOwnProperty.call(message, "serverTimestamp"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.serverTimestamp = typeof message.serverTimestamp === "number" ? $BigInt(message.serverTimestamp) : $util.Long.fromBits(message.serverTimestamp.low >>> 0, message.serverTimestamp.high >>> 0, true).toBigInt();
                else if (typeof message.serverTimestamp === "number")
                    object.serverTimestamp = options.longs === $String ? $String(message.serverTimestamp) : message.serverTimestamp;
                else
                    object.serverTimestamp = options.longs === $String ? $util.Long.prototype.toString.call(message.serverTimestamp) : options.longs === $Number ? new $util.LongBits(message.serverTimestamp.low >>> 0, message.serverTimestamp.high >>> 0).toNumber(true) : message.serverTimestamp;
            return object;
        };

        /**
         * Converts this Pong to JSON.
         * @function toJSON
         * @memberof fh.Pong
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Pong.prototype.toJSON = function() {
            return Pong.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Pong
         * @function getTypeUrl
         * @memberof fh.Pong
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Pong.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.Pong";
        };

        return Pong;
    })();

    fh.ErrorFrame = (function() {

        /**
         * Properties of an ErrorFrame.
         * @typedef {Object} fh.ErrorFrame.$Properties
         * @property {string|null} [code] ErrorFrame code
         * @property {string|null} [message] ErrorFrame message
         * @property {boolean|null} [fatal] ErrorFrame fatal
         * @property {string|null} [reference] ErrorFrame reference
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of an ErrorFrame.
         * @memberof fh
         * @interface IErrorFrame
         * @augments fh.ErrorFrame.$Properties
         * @deprecated Use fh.ErrorFrame.$Properties instead.
         */

        /**
         * Shape of an ErrorFrame.
         * @typedef {fh.ErrorFrame.$Properties} fh.ErrorFrame.$Shape
         */

        /**
         * Constructs a new ErrorFrame.
         * @memberof fh
         * @classdesc Represents an ErrorFrame.
         * @constructor
         * @param {fh.ErrorFrame.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ErrorFrame = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ErrorFrame code.
         * @member {string} code
         * @memberof fh.ErrorFrame
         * @instance
         */
        ErrorFrame.prototype.code = "";

        /**
         * ErrorFrame message.
         * @member {string} message
         * @memberof fh.ErrorFrame
         * @instance
         */
        ErrorFrame.prototype.message = "";

        /**
         * ErrorFrame fatal.
         * @member {boolean} fatal
         * @memberof fh.ErrorFrame
         * @instance
         */
        ErrorFrame.prototype.fatal = false;

        /**
         * ErrorFrame reference.
         * @member {string} reference
         * @memberof fh.ErrorFrame
         * @instance
         */
        ErrorFrame.prototype.reference = "";

        /**
         * Creates a new ErrorFrame instance using the specified properties.
         * @function create
         * @memberof fh.ErrorFrame
         * @static
         * @param {fh.ErrorFrame.$Properties=} [properties] Properties to set
         * @returns {fh.ErrorFrame} ErrorFrame instance
         * @type {{
         *   (properties: fh.ErrorFrame.$Shape): fh.ErrorFrame & fh.ErrorFrame.$Shape;
         *   (properties?: fh.ErrorFrame.$Properties): fh.ErrorFrame;
         * }}
         */
        ErrorFrame.create = function(properties) {
            return new ErrorFrame(properties);
        };

        /**
         * Encodes the specified ErrorFrame message. Does not implicitly {@link fh.ErrorFrame.verify|verify} messages.
         * @function encode
         * @memberof fh.ErrorFrame
         * @static
         * @param {fh.ErrorFrame.$Properties} message ErrorFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ErrorFrame.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.code != null && $Object.hasOwnProperty.call(message, "code") && message.code !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.code);
            if (message.message != null && $Object.hasOwnProperty.call(message, "message") && message.message !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.message);
            if (message.fatal != null && $Object.hasOwnProperty.call(message, "fatal") && message.fatal !== false)
                writer.uint32(/* id 3, wireType 0 =*/24).bool(message.fatal);
            if (message.reference != null && $Object.hasOwnProperty.call(message, "reference") && message.reference !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.reference);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ErrorFrame message, length delimited. Does not implicitly {@link fh.ErrorFrame.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ErrorFrame
         * @static
         * @param {fh.ErrorFrame.$Properties} message ErrorFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ErrorFrame.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes an ErrorFrame message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ErrorFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ErrorFrame & fh.ErrorFrame.$Shape} ErrorFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ErrorFrame.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ErrorFrame();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.code = value;
                        else
                            delete message.code;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.message = value;
                        else
                            delete message.message;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.fatal = value;
                        else
                            delete message.fatal;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.reference = value;
                        else
                            delete message.reference;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes an ErrorFrame message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ErrorFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ErrorFrame & fh.ErrorFrame.$Shape} ErrorFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ErrorFrame.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies an ErrorFrame message.
         * @function verify
         * @memberof fh.ErrorFrame
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ErrorFrame.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                if (!$util.isString(message.code))
                    return "code: string expected";
            if (message.message != null && $Object.hasOwnProperty.call(message, "message"))
                if (!$util.isString(message.message))
                    return "message: string expected";
            if (message.fatal != null && $Object.hasOwnProperty.call(message, "fatal"))
                if (typeof message.fatal !== "boolean")
                    return "fatal: boolean expected";
            if (message.reference != null && $Object.hasOwnProperty.call(message, "reference"))
                if (!$util.isString(message.reference))
                    return "reference: string expected";
            return null;
        };

        /**
         * Creates an ErrorFrame message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ErrorFrame
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ErrorFrame} ErrorFrame
         */
        ErrorFrame.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ErrorFrame)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ErrorFrame: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ErrorFrame();
            if (object.code != null)
                if (typeof object.code !== "string" || object.code.length)
                    message.code = $String(object.code);
            if (object.message != null)
                if (typeof object.message !== "string" || object.message.length)
                    message.message = $String(object.message);
            if (object.fatal != null)
                if (object.fatal)
                    message.fatal = $Boolean(object.fatal);
            if (object.reference != null)
                if (typeof object.reference !== "string" || object.reference.length)
                    message.reference = $String(object.reference);
            return message;
        };

        /**
         * Creates a plain object from an ErrorFrame message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ErrorFrame
         * @static
         * @param {fh.ErrorFrame} message ErrorFrame
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ErrorFrame.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.code = "";
                object.message = "";
                object.fatal = false;
                object.reference = "";
            }
            if (message.code != null && $Object.hasOwnProperty.call(message, "code"))
                object.code = message.code;
            if (message.message != null && $Object.hasOwnProperty.call(message, "message"))
                object.message = message.message;
            if (message.fatal != null && $Object.hasOwnProperty.call(message, "fatal"))
                object.fatal = message.fatal;
            if (message.reference != null && $Object.hasOwnProperty.call(message, "reference"))
                object.reference = message.reference;
            return object;
        };

        /**
         * Converts this ErrorFrame to JSON.
         * @function toJSON
         * @memberof fh.ErrorFrame
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ErrorFrame.prototype.toJSON = function() {
            return ErrorFrame.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ErrorFrame
         * @function getTypeUrl
         * @memberof fh.ErrorFrame
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ErrorFrame.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ErrorFrame";
        };

        return ErrorFrame;
    })();

    fh.PresenceUpdate = (function() {

        /**
         * Properties of a PresenceUpdate.
         * @typedef {Object} fh.PresenceUpdate.$Properties
         * @property {Uint8Array|null} [accountId] PresenceUpdate accountId
         * @property {boolean|null} [isOnline] PresenceUpdate isOnline
         * @property {number|Long|null} [lastSeen] PresenceUpdate lastSeen
         * @property {string|null} [customStatusText] PresenceUpdate customStatusText
         * @property {string|null} [customStatusEmoji] PresenceUpdate customStatusEmoji
         * @property {number|Long|null} [customStatusExpiresAt] PresenceUpdate customStatusExpiresAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PresenceUpdate.
         * @memberof fh
         * @interface IPresenceUpdate
         * @augments fh.PresenceUpdate.$Properties
         * @deprecated Use fh.PresenceUpdate.$Properties instead.
         */

        /**
         * Shape of a PresenceUpdate.
         * @typedef {fh.PresenceUpdate.$Properties} fh.PresenceUpdate.$Shape
         */

        /**
         * Constructs a new PresenceUpdate.
         * @memberof fh
         * @classdesc Represents a PresenceUpdate.
         * @constructor
         * @param {fh.PresenceUpdate.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PresenceUpdate = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PresenceUpdate accountId.
         * @member {Uint8Array} accountId
         * @memberof fh.PresenceUpdate
         * @instance
         */
        PresenceUpdate.prototype.accountId = $util.newBuffer([]);

        /**
         * PresenceUpdate isOnline.
         * @member {boolean} isOnline
         * @memberof fh.PresenceUpdate
         * @instance
         */
        PresenceUpdate.prototype.isOnline = false;

        /**
         * PresenceUpdate lastSeen.
         * @member {number|Long|null|undefined} lastSeen
         * @memberof fh.PresenceUpdate
         * @instance
         */
        PresenceUpdate.prototype.lastSeen = null;

        /**
         * PresenceUpdate customStatusText.
         * @member {string|null|undefined} customStatusText
         * @memberof fh.PresenceUpdate
         * @instance
         */
        PresenceUpdate.prototype.customStatusText = null;

        /**
         * PresenceUpdate customStatusEmoji.
         * @member {string|null|undefined} customStatusEmoji
         * @memberof fh.PresenceUpdate
         * @instance
         */
        PresenceUpdate.prototype.customStatusEmoji = null;

        /**
         * PresenceUpdate customStatusExpiresAt.
         * @member {number|Long|null|undefined} customStatusExpiresAt
         * @memberof fh.PresenceUpdate
         * @instance
         */
        PresenceUpdate.prototype.customStatusExpiresAt = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PresenceUpdate.prototype, "_lastSeen", {
            get: $util.oneOfGetter($oneOfFields = ["lastSeen"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PresenceUpdate.prototype, "_customStatusText", {
            get: $util.oneOfGetter($oneOfFields = ["customStatusText"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PresenceUpdate.prototype, "_customStatusEmoji", {
            get: $util.oneOfGetter($oneOfFields = ["customStatusEmoji"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PresenceUpdate.prototype, "_customStatusExpiresAt", {
            get: $util.oneOfGetter($oneOfFields = ["customStatusExpiresAt"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new PresenceUpdate instance using the specified properties.
         * @function create
         * @memberof fh.PresenceUpdate
         * @static
         * @param {fh.PresenceUpdate.$Properties=} [properties] Properties to set
         * @returns {fh.PresenceUpdate} PresenceUpdate instance
         * @type {{
         *   (properties: fh.PresenceUpdate.$Shape): fh.PresenceUpdate & fh.PresenceUpdate.$Shape;
         *   (properties?: fh.PresenceUpdate.$Properties): fh.PresenceUpdate;
         * }}
         */
        PresenceUpdate.create = function(properties) {
            return new PresenceUpdate(properties);
        };

        /**
         * Encodes the specified PresenceUpdate message. Does not implicitly {@link fh.PresenceUpdate.verify|verify} messages.
         * @function encode
         * @memberof fh.PresenceUpdate
         * @static
         * @param {fh.PresenceUpdate.$Properties} message PresenceUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PresenceUpdate.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId") && message.accountId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.accountId);
            if (message.isOnline != null && $Object.hasOwnProperty.call(message, "isOnline") && message.isOnline !== false)
                writer.uint32(/* id 2, wireType 0 =*/16).bool(message.isOnline);
            if (message.lastSeen != null && $Object.hasOwnProperty.call(message, "lastSeen"))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.lastSeen);
            if (message.customStatusText != null && $Object.hasOwnProperty.call(message, "customStatusText"))
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.customStatusText);
            if (message.customStatusEmoji != null && $Object.hasOwnProperty.call(message, "customStatusEmoji"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.customStatusEmoji);
            if (message.customStatusExpiresAt != null && $Object.hasOwnProperty.call(message, "customStatusExpiresAt"))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.customStatusExpiresAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PresenceUpdate message, length delimited. Does not implicitly {@link fh.PresenceUpdate.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.PresenceUpdate
         * @static
         * @param {fh.PresenceUpdate.$Properties} message PresenceUpdate message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PresenceUpdate.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PresenceUpdate message from the specified reader or buffer.
         * @function decode
         * @memberof fh.PresenceUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.PresenceUpdate & fh.PresenceUpdate.$Shape} PresenceUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PresenceUpdate.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.PresenceUpdate();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.accountId = value;
                        else
                            delete message.accountId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.isOnline = value;
                        else
                            delete message.isOnline;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        message.lastSeen = reader.int64();
                        message._lastSeen = "lastSeen";
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        message.customStatusText = reader.stringVerify();
                        message._customStatusText = "customStatusText";
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.customStatusEmoji = reader.stringVerify();
                        message._customStatusEmoji = "customStatusEmoji";
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        message.customStatusExpiresAt = reader.int64();
                        message._customStatusExpiresAt = "customStatusExpiresAt";
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PresenceUpdate message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.PresenceUpdate
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.PresenceUpdate & fh.PresenceUpdate.$Shape} PresenceUpdate
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PresenceUpdate.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PresenceUpdate message.
         * @function verify
         * @memberof fh.PresenceUpdate
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PresenceUpdate.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                if (!(message.accountId && typeof message.accountId.length === "number" || $util.isString(message.accountId)))
                    return "accountId: buffer expected";
            if (message.isOnline != null && $Object.hasOwnProperty.call(message, "isOnline"))
                if (typeof message.isOnline !== "boolean")
                    return "isOnline: boolean expected";
            if (message.lastSeen != null && $Object.hasOwnProperty.call(message, "lastSeen")) {
                properties._lastSeen = 1;
                if (!$util.isInteger(message.lastSeen) && !(message.lastSeen && $util.isInteger(message.lastSeen.low) && $util.isInteger(message.lastSeen.high)))
                    return "lastSeen: integer|Long expected";
            }
            if (message.customStatusText != null && $Object.hasOwnProperty.call(message, "customStatusText")) {
                properties._customStatusText = 1;
                if (!$util.isString(message.customStatusText))
                    return "customStatusText: string expected";
            }
            if (message.customStatusEmoji != null && $Object.hasOwnProperty.call(message, "customStatusEmoji")) {
                properties._customStatusEmoji = 1;
                if (!$util.isString(message.customStatusEmoji))
                    return "customStatusEmoji: string expected";
            }
            if (message.customStatusExpiresAt != null && $Object.hasOwnProperty.call(message, "customStatusExpiresAt")) {
                properties._customStatusExpiresAt = 1;
                if (!$util.isInteger(message.customStatusExpiresAt) && !(message.customStatusExpiresAt && $util.isInteger(message.customStatusExpiresAt.low) && $util.isInteger(message.customStatusExpiresAt.high)))
                    return "customStatusExpiresAt: integer|Long expected";
            }
            return null;
        };

        /**
         * Creates a PresenceUpdate message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.PresenceUpdate
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.PresenceUpdate} PresenceUpdate
         */
        PresenceUpdate.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.PresenceUpdate)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.PresenceUpdate: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.PresenceUpdate();
            if (object.accountId != null)
                if (object.accountId.length)
                    if (typeof object.accountId === "string")
                        $util.base64.decode(object.accountId, message.accountId = $util.newBuffer($util.base64.length(object.accountId)), 0);
                    else if (object.accountId.length >= 0)
                        message.accountId = object.accountId;
            if (object.isOnline != null)
                if (object.isOnline)
                    message.isOnline = $Boolean(object.isOnline);
            if (object.lastSeen != null)
                if ($util.Long)
                    message.lastSeen = $util.Long.fromValue(object.lastSeen, false);
                else if (typeof object.lastSeen === "string")
                    message.lastSeen = $parseInt(object.lastSeen, 10);
                else if (typeof object.lastSeen === "number")
                    message.lastSeen = object.lastSeen;
                else if (typeof object.lastSeen === "object")
                    message.lastSeen = new $util.LongBits(object.lastSeen.low >>> 0, object.lastSeen.high >>> 0).toNumber();
            if (object.customStatusText != null)
                message.customStatusText = $String(object.customStatusText);
            if (object.customStatusEmoji != null)
                message.customStatusEmoji = $String(object.customStatusEmoji);
            if (object.customStatusExpiresAt != null)
                if ($util.Long)
                    message.customStatusExpiresAt = $util.Long.fromValue(object.customStatusExpiresAt, false);
                else if (typeof object.customStatusExpiresAt === "string")
                    message.customStatusExpiresAt = $parseInt(object.customStatusExpiresAt, 10);
                else if (typeof object.customStatusExpiresAt === "number")
                    message.customStatusExpiresAt = object.customStatusExpiresAt;
                else if (typeof object.customStatusExpiresAt === "object")
                    message.customStatusExpiresAt = new $util.LongBits(object.customStatusExpiresAt.low >>> 0, object.customStatusExpiresAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PresenceUpdate message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.PresenceUpdate
         * @static
         * @param {fh.PresenceUpdate} message PresenceUpdate
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PresenceUpdate.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.accountId = "";
                else {
                    object.accountId = [];
                    if (options.bytes !== $Array)
                        object.accountId = $util.newBuffer(object.accountId);
                }
                object.isOnline = false;
            }
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = options.bytes === $String ? $util.base64.encode(message.accountId, 0, message.accountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.accountId) : message.accountId;
            if (message.isOnline != null && $Object.hasOwnProperty.call(message, "isOnline"))
                object.isOnline = message.isOnline;
            if (message.lastSeen != null && $Object.hasOwnProperty.call(message, "lastSeen"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.lastSeen = typeof message.lastSeen === "number" ? $BigInt(message.lastSeen) : $util.Long.fromBits(message.lastSeen.low >>> 0, message.lastSeen.high >>> 0, false).toBigInt();
                else if (typeof message.lastSeen === "number")
                    object.lastSeen = options.longs === $String ? $String(message.lastSeen) : message.lastSeen;
                else
                    object.lastSeen = options.longs === $String ? $util.Long.prototype.toString.call(message.lastSeen) : options.longs === $Number ? new $util.LongBits(message.lastSeen.low >>> 0, message.lastSeen.high >>> 0).toNumber() : message.lastSeen;
            if (message.customStatusText != null && $Object.hasOwnProperty.call(message, "customStatusText"))
                object.customStatusText = message.customStatusText;
            if (message.customStatusEmoji != null && $Object.hasOwnProperty.call(message, "customStatusEmoji"))
                object.customStatusEmoji = message.customStatusEmoji;
            if (message.customStatusExpiresAt != null && $Object.hasOwnProperty.call(message, "customStatusExpiresAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.customStatusExpiresAt = typeof message.customStatusExpiresAt === "number" ? $BigInt(message.customStatusExpiresAt) : $util.Long.fromBits(message.customStatusExpiresAt.low >>> 0, message.customStatusExpiresAt.high >>> 0, false).toBigInt();
                else if (typeof message.customStatusExpiresAt === "number")
                    object.customStatusExpiresAt = options.longs === $String ? $String(message.customStatusExpiresAt) : message.customStatusExpiresAt;
                else
                    object.customStatusExpiresAt = options.longs === $String ? $util.Long.prototype.toString.call(message.customStatusExpiresAt) : options.longs === $Number ? new $util.LongBits(message.customStatusExpiresAt.low >>> 0, message.customStatusExpiresAt.high >>> 0).toNumber() : message.customStatusExpiresAt;
            return object;
        };

        /**
         * Converts this PresenceUpdate to JSON.
         * @function toJSON
         * @memberof fh.PresenceUpdate
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PresenceUpdate.prototype.toJSON = function() {
            return PresenceUpdate.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PresenceUpdate
         * @function getTypeUrl
         * @memberof fh.PresenceUpdate
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PresenceUpdate.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.PresenceUpdate";
        };

        return PresenceUpdate;
    })();

    fh.BotMessageDelivery = (function() {

        /**
         * Properties of a BotMessageDelivery.
         * @typedef {Object} fh.BotMessageDelivery.$Properties
         * @property {string|null} [messageId] BotMessageDelivery messageId
         * @property {Uint8Array|null} [botId] BotMessageDelivery botId
         * @property {Uint8Array|null} [accountId] BotMessageDelivery accountId
         * @property {string|null} [text] BotMessageDelivery text
         * @property {string|null} [replyToMessageId] BotMessageDelivery replyToMessageId
         * @property {number|Long|null} [createdAt] BotMessageDelivery createdAt
         * @property {string|null} [replyMarkup] BotMessageDelivery replyMarkup
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a BotMessageDelivery.
         * @memberof fh
         * @interface IBotMessageDelivery
         * @augments fh.BotMessageDelivery.$Properties
         * @deprecated Use fh.BotMessageDelivery.$Properties instead.
         */

        /**
         * Shape of a BotMessageDelivery.
         * @typedef {fh.BotMessageDelivery.$Properties} fh.BotMessageDelivery.$Shape
         */

        /**
         * Constructs a new BotMessageDelivery.
         * @memberof fh
         * @classdesc Represents a BotMessageDelivery.
         * @constructor
         * @param {fh.BotMessageDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const BotMessageDelivery = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * BotMessageDelivery messageId.
         * @member {string} messageId
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.messageId = "";

        /**
         * BotMessageDelivery botId.
         * @member {Uint8Array} botId
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.botId = $util.newBuffer([]);

        /**
         * BotMessageDelivery accountId.
         * @member {Uint8Array} accountId
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.accountId = $util.newBuffer([]);

        /**
         * BotMessageDelivery text.
         * @member {string} text
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.text = "";

        /**
         * BotMessageDelivery replyToMessageId.
         * @member {string|null|undefined} replyToMessageId
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.replyToMessageId = null;

        /**
         * BotMessageDelivery createdAt.
         * @member {number|Long} createdAt
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.createdAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * BotMessageDelivery replyMarkup.
         * @member {string|null|undefined} replyMarkup
         * @memberof fh.BotMessageDelivery
         * @instance
         */
        BotMessageDelivery.prototype.replyMarkup = null;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(BotMessageDelivery.prototype, "_replyToMessageId", {
            get: $util.oneOfGetter($oneOfFields = ["replyToMessageId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(BotMessageDelivery.prototype, "_replyMarkup", {
            get: $util.oneOfGetter($oneOfFields = ["replyMarkup"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new BotMessageDelivery instance using the specified properties.
         * @function create
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {fh.BotMessageDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.BotMessageDelivery} BotMessageDelivery instance
         * @type {{
         *   (properties: fh.BotMessageDelivery.$Shape): fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape;
         *   (properties?: fh.BotMessageDelivery.$Properties): fh.BotMessageDelivery;
         * }}
         */
        BotMessageDelivery.create = function(properties) {
            return new BotMessageDelivery(properties);
        };

        /**
         * Encodes the specified BotMessageDelivery message. Does not implicitly {@link fh.BotMessageDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {fh.BotMessageDelivery.$Properties} message BotMessageDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotMessageDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId") && message.messageId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.messageId);
            if (message.botId != null && $Object.hasOwnProperty.call(message, "botId") && message.botId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.botId);
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId") && message.accountId.length)
                writer.uint32(/* id 3, wireType 2 =*/26).bytes(message.accountId);
            if (message.text != null && $Object.hasOwnProperty.call(message, "text") && message.text !== "")
                writer.uint32(/* id 4, wireType 2 =*/34).string(message.text);
            if (message.replyToMessageId != null && $Object.hasOwnProperty.call(message, "replyToMessageId"))
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.replyToMessageId);
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt") && (typeof message.createdAt === "object" ? message.createdAt.low || message.createdAt.high : message.createdAt !== 0))
                writer.uint32(/* id 6, wireType 0 =*/48).int64(message.createdAt);
            if (message.replyMarkup != null && $Object.hasOwnProperty.call(message, "replyMarkup"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.replyMarkup);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified BotMessageDelivery message, length delimited. Does not implicitly {@link fh.BotMessageDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {fh.BotMessageDelivery.$Properties} message BotMessageDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotMessageDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a BotMessageDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape} BotMessageDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotMessageDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.BotMessageDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.messageId = value;
                        else
                            delete message.messageId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.botId = value;
                        else
                            delete message.botId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.accountId = value;
                        else
                            delete message.accountId;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.text = value;
                        else
                            delete message.text;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        message.replyToMessageId = reader.stringVerify();
                        message._replyToMessageId = "replyToMessageId";
                        continue;
                    }
                case 6: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.createdAt = value;
                        else
                            delete message.createdAt;
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.replyMarkup = reader.stringVerify();
                        message._replyMarkup = "replyMarkup";
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a BotMessageDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.BotMessageDelivery & fh.BotMessageDelivery.$Shape} BotMessageDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotMessageDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BotMessageDelivery message.
         * @function verify
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BotMessageDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                if (!$util.isString(message.messageId))
                    return "messageId: string expected";
            if (message.botId != null && $Object.hasOwnProperty.call(message, "botId"))
                if (!(message.botId && typeof message.botId.length === "number" || $util.isString(message.botId)))
                    return "botId: buffer expected";
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                if (!(message.accountId && typeof message.accountId.length === "number" || $util.isString(message.accountId)))
                    return "accountId: buffer expected";
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                if (!$util.isString(message.text))
                    return "text: string expected";
            if (message.replyToMessageId != null && $Object.hasOwnProperty.call(message, "replyToMessageId")) {
                properties._replyToMessageId = 1;
                if (!$util.isString(message.replyToMessageId))
                    return "replyToMessageId: string expected";
            }
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (!$util.isInteger(message.createdAt) && !(message.createdAt && $util.isInteger(message.createdAt.low) && $util.isInteger(message.createdAt.high)))
                    return "createdAt: integer|Long expected";
            if (message.replyMarkup != null && $Object.hasOwnProperty.call(message, "replyMarkup")) {
                properties._replyMarkup = 1;
                if (!$util.isString(message.replyMarkup))
                    return "replyMarkup: string expected";
            }
            return null;
        };

        /**
         * Creates a BotMessageDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.BotMessageDelivery} BotMessageDelivery
         */
        BotMessageDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.BotMessageDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.BotMessageDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.BotMessageDelivery();
            if (object.messageId != null)
                if (typeof object.messageId !== "string" || object.messageId.length)
                    message.messageId = $String(object.messageId);
            if (object.botId != null)
                if (object.botId.length)
                    if (typeof object.botId === "string")
                        $util.base64.decode(object.botId, message.botId = $util.newBuffer($util.base64.length(object.botId)), 0);
                    else if (object.botId.length >= 0)
                        message.botId = object.botId;
            if (object.accountId != null)
                if (object.accountId.length)
                    if (typeof object.accountId === "string")
                        $util.base64.decode(object.accountId, message.accountId = $util.newBuffer($util.base64.length(object.accountId)), 0);
                    else if (object.accountId.length >= 0)
                        message.accountId = object.accountId;
            if (object.text != null)
                if (typeof object.text !== "string" || object.text.length)
                    message.text = $String(object.text);
            if (object.replyToMessageId != null)
                message.replyToMessageId = $String(object.replyToMessageId);
            if (object.createdAt != null)
                if (typeof object.createdAt === "object" ? object.createdAt.low || object.createdAt.high : $Number(object.createdAt) !== 0)
                    if ($util.Long)
                        message.createdAt = $util.Long.fromValue(object.createdAt, false);
                    else if (typeof object.createdAt === "string")
                        message.createdAt = $parseInt(object.createdAt, 10);
                    else if (typeof object.createdAt === "number")
                        message.createdAt = object.createdAt;
                    else if (typeof object.createdAt === "object")
                        message.createdAt = new $util.LongBits(object.createdAt.low >>> 0, object.createdAt.high >>> 0).toNumber();
            if (object.replyMarkup != null)
                message.replyMarkup = $String(object.replyMarkup);
            return message;
        };

        /**
         * Creates a plain object from a BotMessageDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {fh.BotMessageDelivery} message BotMessageDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BotMessageDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.messageId = "";
                if (options.bytes === $String)
                    object.botId = "";
                else {
                    object.botId = [];
                    if (options.bytes !== $Array)
                        object.botId = $util.newBuffer(object.botId);
                }
                if (options.bytes === $String)
                    object.accountId = "";
                else {
                    object.accountId = [];
                    if (options.bytes !== $Array)
                        object.accountId = $util.newBuffer(object.accountId);
                }
                object.text = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.createdAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.createdAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                object.messageId = message.messageId;
            if (message.botId != null && $Object.hasOwnProperty.call(message, "botId"))
                object.botId = options.bytes === $String ? $util.base64.encode(message.botId, 0, message.botId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.botId) : message.botId;
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = options.bytes === $String ? $util.base64.encode(message.accountId, 0, message.accountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.accountId) : message.accountId;
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                object.text = message.text;
            if (message.replyToMessageId != null && $Object.hasOwnProperty.call(message, "replyToMessageId"))
                object.replyToMessageId = message.replyToMessageId;
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.createdAt = typeof message.createdAt === "number" ? $BigInt(message.createdAt) : $util.Long.fromBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0, false).toBigInt();
                else if (typeof message.createdAt === "number")
                    object.createdAt = options.longs === $String ? $String(message.createdAt) : message.createdAt;
                else
                    object.createdAt = options.longs === $String ? $util.Long.prototype.toString.call(message.createdAt) : options.longs === $Number ? new $util.LongBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0).toNumber() : message.createdAt;
            if (message.replyMarkup != null && $Object.hasOwnProperty.call(message, "replyMarkup"))
                object.replyMarkup = message.replyMarkup;
            return object;
        };

        /**
         * Converts this BotMessageDelivery to JSON.
         * @function toJSON
         * @memberof fh.BotMessageDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BotMessageDelivery.prototype.toJSON = function() {
            return BotMessageDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for BotMessageDelivery
         * @function getTypeUrl
         * @memberof fh.BotMessageDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        BotMessageDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.BotMessageDelivery";
        };

        return BotMessageDelivery;
    })();

    fh.ChannelPostDelivery = (function() {

        /**
         * Properties of a ChannelPostDelivery.
         * @typedef {Object} fh.ChannelPostDelivery.$Properties
         * @property {string|null} [postId] ChannelPostDelivery postId
         * @property {Uint8Array|null} [channelId] ChannelPostDelivery channelId
         * @property {string|null} [authorType] ChannelPostDelivery authorType
         * @property {Uint8Array|null} [authorId] ChannelPostDelivery authorId
         * @property {string|null} [text] ChannelPostDelivery text
         * @property {Array.<string>|null} [attachmentIds] ChannelPostDelivery attachmentIds
         * @property {string|null} [replyToPostId] ChannelPostDelivery replyToPostId
         * @property {number|Long|null} [createdAt] ChannelPostDelivery createdAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ChannelPostDelivery.
         * @memberof fh
         * @interface IChannelPostDelivery
         * @augments fh.ChannelPostDelivery.$Properties
         * @deprecated Use fh.ChannelPostDelivery.$Properties instead.
         */

        /**
         * Shape of a ChannelPostDelivery.
         * @typedef {fh.ChannelPostDelivery.$Properties} fh.ChannelPostDelivery.$Shape
         */

        /**
         * Constructs a new ChannelPostDelivery.
         * @memberof fh
         * @classdesc Represents a ChannelPostDelivery.
         * @constructor
         * @param {fh.ChannelPostDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ChannelPostDelivery = function (properties) {
            this.attachmentIds = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ChannelPostDelivery postId.
         * @member {string} postId
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.postId = "";

        /**
         * ChannelPostDelivery channelId.
         * @member {Uint8Array} channelId
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.channelId = $util.newBuffer([]);

        /**
         * ChannelPostDelivery authorType.
         * @member {string} authorType
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.authorType = "";

        /**
         * ChannelPostDelivery authorId.
         * @member {Uint8Array} authorId
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.authorId = $util.newBuffer([]);

        /**
         * ChannelPostDelivery text.
         * @member {string} text
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.text = "";

        /**
         * ChannelPostDelivery attachmentIds.
         * @member {Array.<string>} attachmentIds
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.attachmentIds = $util.emptyArray;

        /**
         * ChannelPostDelivery replyToPostId.
         * @member {string|null|undefined} replyToPostId
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.replyToPostId = null;

        /**
         * ChannelPostDelivery createdAt.
         * @member {number|Long} createdAt
         * @memberof fh.ChannelPostDelivery
         * @instance
         */
        ChannelPostDelivery.prototype.createdAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(ChannelPostDelivery.prototype, "_replyToPostId", {
            get: $util.oneOfGetter($oneOfFields = ["replyToPostId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ChannelPostDelivery instance using the specified properties.
         * @function create
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {fh.ChannelPostDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.ChannelPostDelivery} ChannelPostDelivery instance
         * @type {{
         *   (properties: fh.ChannelPostDelivery.$Shape): fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape;
         *   (properties?: fh.ChannelPostDelivery.$Properties): fh.ChannelPostDelivery;
         * }}
         */
        ChannelPostDelivery.create = function(properties) {
            return new ChannelPostDelivery(properties);
        };

        /**
         * Encodes the specified ChannelPostDelivery message. Does not implicitly {@link fh.ChannelPostDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {fh.ChannelPostDelivery.$Properties} message ChannelPostDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChannelPostDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.postId != null && $Object.hasOwnProperty.call(message, "postId") && message.postId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.postId);
            if (message.channelId != null && $Object.hasOwnProperty.call(message, "channelId") && message.channelId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.channelId);
            if (message.authorType != null && $Object.hasOwnProperty.call(message, "authorType") && message.authorType !== "")
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.authorType);
            if (message.authorId != null && $Object.hasOwnProperty.call(message, "authorId") && message.authorId.length)
                writer.uint32(/* id 4, wireType 2 =*/34).bytes(message.authorId);
            if (message.text != null && $Object.hasOwnProperty.call(message, "text") && message.text !== "")
                writer.uint32(/* id 5, wireType 2 =*/42).string(message.text);
            if (message.attachmentIds != null && message.attachmentIds.length)
                for (let i = 0; i < message.attachmentIds.length; ++i)
                    writer.uint32(/* id 6, wireType 2 =*/50).string(message.attachmentIds[i]);
            if (message.replyToPostId != null && $Object.hasOwnProperty.call(message, "replyToPostId"))
                writer.uint32(/* id 7, wireType 2 =*/58).string(message.replyToPostId);
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt") && (typeof message.createdAt === "object" ? message.createdAt.low || message.createdAt.high : message.createdAt !== 0))
                writer.uint32(/* id 8, wireType 0 =*/64).int64(message.createdAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ChannelPostDelivery message, length delimited. Does not implicitly {@link fh.ChannelPostDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {fh.ChannelPostDelivery.$Properties} message ChannelPostDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ChannelPostDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ChannelPostDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape} ChannelPostDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChannelPostDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ChannelPostDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.postId = value;
                        else
                            delete message.postId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.channelId = value;
                        else
                            delete message.channelId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.authorType = value;
                        else
                            delete message.authorType;
                        continue;
                    }
                case 4: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.authorId = value;
                        else
                            delete message.authorId;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.text = value;
                        else
                            delete message.text;
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        if (!(message.attachmentIds && message.attachmentIds.length))
                            message.attachmentIds = [];
                        message.attachmentIds.push(reader.stringVerify());
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        message.replyToPostId = reader.stringVerify();
                        message._replyToPostId = "replyToPostId";
                        continue;
                    }
                case 8: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.createdAt = value;
                        else
                            delete message.createdAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ChannelPostDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ChannelPostDelivery & fh.ChannelPostDelivery.$Shape} ChannelPostDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ChannelPostDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ChannelPostDelivery message.
         * @function verify
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ChannelPostDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.postId != null && $Object.hasOwnProperty.call(message, "postId"))
                if (!$util.isString(message.postId))
                    return "postId: string expected";
            if (message.channelId != null && $Object.hasOwnProperty.call(message, "channelId"))
                if (!(message.channelId && typeof message.channelId.length === "number" || $util.isString(message.channelId)))
                    return "channelId: buffer expected";
            if (message.authorType != null && $Object.hasOwnProperty.call(message, "authorType"))
                if (!$util.isString(message.authorType))
                    return "authorType: string expected";
            if (message.authorId != null && $Object.hasOwnProperty.call(message, "authorId"))
                if (!(message.authorId && typeof message.authorId.length === "number" || $util.isString(message.authorId)))
                    return "authorId: buffer expected";
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                if (!$util.isString(message.text))
                    return "text: string expected";
            if (message.attachmentIds != null && $Object.hasOwnProperty.call(message, "attachmentIds")) {
                if (!$Array.isArray(message.attachmentIds))
                    return "attachmentIds: array expected";
                for (let i = 0; i < message.attachmentIds.length; ++i)
                    if (!$util.isString(message.attachmentIds[i]))
                        return "attachmentIds: string[] expected";
            }
            if (message.replyToPostId != null && $Object.hasOwnProperty.call(message, "replyToPostId")) {
                properties._replyToPostId = 1;
                if (!$util.isString(message.replyToPostId))
                    return "replyToPostId: string expected";
            }
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (!$util.isInteger(message.createdAt) && !(message.createdAt && $util.isInteger(message.createdAt.low) && $util.isInteger(message.createdAt.high)))
                    return "createdAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a ChannelPostDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ChannelPostDelivery} ChannelPostDelivery
         */
        ChannelPostDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ChannelPostDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ChannelPostDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ChannelPostDelivery();
            if (object.postId != null)
                if (typeof object.postId !== "string" || object.postId.length)
                    message.postId = $String(object.postId);
            if (object.channelId != null)
                if (object.channelId.length)
                    if (typeof object.channelId === "string")
                        $util.base64.decode(object.channelId, message.channelId = $util.newBuffer($util.base64.length(object.channelId)), 0);
                    else if (object.channelId.length >= 0)
                        message.channelId = object.channelId;
            if (object.authorType != null)
                if (typeof object.authorType !== "string" || object.authorType.length)
                    message.authorType = $String(object.authorType);
            if (object.authorId != null)
                if (object.authorId.length)
                    if (typeof object.authorId === "string")
                        $util.base64.decode(object.authorId, message.authorId = $util.newBuffer($util.base64.length(object.authorId)), 0);
                    else if (object.authorId.length >= 0)
                        message.authorId = object.authorId;
            if (object.text != null)
                if (typeof object.text !== "string" || object.text.length)
                    message.text = $String(object.text);
            if (object.attachmentIds) {
                if (!$Array.isArray(object.attachmentIds))
                    throw $TypeError(".fh.ChannelPostDelivery.attachmentIds: array expected");
                message.attachmentIds = $Array(object.attachmentIds.length);
                for (let i = 0; i < object.attachmentIds.length; ++i)
                    message.attachmentIds[i] = $String(object.attachmentIds[i]);
            }
            if (object.replyToPostId != null)
                message.replyToPostId = $String(object.replyToPostId);
            if (object.createdAt != null)
                if (typeof object.createdAt === "object" ? object.createdAt.low || object.createdAt.high : $Number(object.createdAt) !== 0)
                    if ($util.Long)
                        message.createdAt = $util.Long.fromValue(object.createdAt, false);
                    else if (typeof object.createdAt === "string")
                        message.createdAt = $parseInt(object.createdAt, 10);
                    else if (typeof object.createdAt === "number")
                        message.createdAt = object.createdAt;
                    else if (typeof object.createdAt === "object")
                        message.createdAt = new $util.LongBits(object.createdAt.low >>> 0, object.createdAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ChannelPostDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {fh.ChannelPostDelivery} message ChannelPostDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ChannelPostDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.attachmentIds = [];
            if (options.defaults) {
                object.postId = "";
                if (options.bytes === $String)
                    object.channelId = "";
                else {
                    object.channelId = [];
                    if (options.bytes !== $Array)
                        object.channelId = $util.newBuffer(object.channelId);
                }
                object.authorType = "";
                if (options.bytes === $String)
                    object.authorId = "";
                else {
                    object.authorId = [];
                    if (options.bytes !== $Array)
                        object.authorId = $util.newBuffer(object.authorId);
                }
                object.text = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.createdAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.createdAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.postId != null && $Object.hasOwnProperty.call(message, "postId"))
                object.postId = message.postId;
            if (message.channelId != null && $Object.hasOwnProperty.call(message, "channelId"))
                object.channelId = options.bytes === $String ? $util.base64.encode(message.channelId, 0, message.channelId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.channelId) : message.channelId;
            if (message.authorType != null && $Object.hasOwnProperty.call(message, "authorType"))
                object.authorType = message.authorType;
            if (message.authorId != null && $Object.hasOwnProperty.call(message, "authorId"))
                object.authorId = options.bytes === $String ? $util.base64.encode(message.authorId, 0, message.authorId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.authorId) : message.authorId;
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                object.text = message.text;
            if (message.attachmentIds && message.attachmentIds.length) {
                object.attachmentIds = $Array(message.attachmentIds.length);
                for (let j = 0; j < message.attachmentIds.length; ++j)
                    object.attachmentIds[j] = message.attachmentIds[j];
            }
            if (message.replyToPostId != null && $Object.hasOwnProperty.call(message, "replyToPostId"))
                object.replyToPostId = message.replyToPostId;
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.createdAt = typeof message.createdAt === "number" ? $BigInt(message.createdAt) : $util.Long.fromBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0, false).toBigInt();
                else if (typeof message.createdAt === "number")
                    object.createdAt = options.longs === $String ? $String(message.createdAt) : message.createdAt;
                else
                    object.createdAt = options.longs === $String ? $util.Long.prototype.toString.call(message.createdAt) : options.longs === $Number ? new $util.LongBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0).toNumber() : message.createdAt;
            return object;
        };

        /**
         * Converts this ChannelPostDelivery to JSON.
         * @function toJSON
         * @memberof fh.ChannelPostDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ChannelPostDelivery.prototype.toJSON = function() {
            return ChannelPostDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ChannelPostDelivery
         * @function getTypeUrl
         * @memberof fh.ChannelPostDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ChannelPostDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ChannelPostDelivery";
        };

        return ChannelPostDelivery;
    })();

    fh.TypingFrame = (function() {

        /**
         * Properties of a TypingFrame.
         * @typedef {Object} fh.TypingFrame.$Properties
         * @property {Uint8Array|null} [conversationId] TypingFrame conversationId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a TypingFrame.
         * @memberof fh
         * @interface ITypingFrame
         * @augments fh.TypingFrame.$Properties
         * @deprecated Use fh.TypingFrame.$Properties instead.
         */

        /**
         * Shape of a TypingFrame.
         * @typedef {fh.TypingFrame.$Properties} fh.TypingFrame.$Shape
         */

        /**
         * Constructs a new TypingFrame.
         * @memberof fh
         * @classdesc Represents a TypingFrame.
         * @constructor
         * @param {fh.TypingFrame.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const TypingFrame = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * TypingFrame conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.TypingFrame
         * @instance
         */
        TypingFrame.prototype.conversationId = $util.newBuffer([]);

        /**
         * Creates a new TypingFrame instance using the specified properties.
         * @function create
         * @memberof fh.TypingFrame
         * @static
         * @param {fh.TypingFrame.$Properties=} [properties] Properties to set
         * @returns {fh.TypingFrame} TypingFrame instance
         * @type {{
         *   (properties: fh.TypingFrame.$Shape): fh.TypingFrame & fh.TypingFrame.$Shape;
         *   (properties?: fh.TypingFrame.$Properties): fh.TypingFrame;
         * }}
         */
        TypingFrame.create = function(properties) {
            return new TypingFrame(properties);
        };

        /**
         * Encodes the specified TypingFrame message. Does not implicitly {@link fh.TypingFrame.verify|verify} messages.
         * @function encode
         * @memberof fh.TypingFrame
         * @static
         * @param {fh.TypingFrame.$Properties} message TypingFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TypingFrame.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified TypingFrame message, length delimited. Does not implicitly {@link fh.TypingFrame.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.TypingFrame
         * @static
         * @param {fh.TypingFrame.$Properties} message TypingFrame message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TypingFrame.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a TypingFrame message from the specified reader or buffer.
         * @function decode
         * @memberof fh.TypingFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.TypingFrame & fh.TypingFrame.$Shape} TypingFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TypingFrame.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.TypingFrame();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a TypingFrame message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.TypingFrame
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.TypingFrame & fh.TypingFrame.$Shape} TypingFrame
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TypingFrame.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TypingFrame message.
         * @function verify
         * @memberof fh.TypingFrame
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TypingFrame.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            return null;
        };

        /**
         * Creates a TypingFrame message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.TypingFrame
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.TypingFrame} TypingFrame
         */
        TypingFrame.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.TypingFrame)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.TypingFrame: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.TypingFrame();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            return message;
        };

        /**
         * Creates a plain object from a TypingFrame message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.TypingFrame
         * @static
         * @param {fh.TypingFrame} message TypingFrame
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TypingFrame.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            return object;
        };

        /**
         * Converts this TypingFrame to JSON.
         * @function toJSON
         * @memberof fh.TypingFrame
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TypingFrame.prototype.toJSON = function() {
            return TypingFrame.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for TypingFrame
         * @function getTypeUrl
         * @memberof fh.TypingFrame
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        TypingFrame.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.TypingFrame";
        };

        return TypingFrame;
    })();

    fh.TypingDelivery = (function() {

        /**
         * Properties of a TypingDelivery.
         * @typedef {Object} fh.TypingDelivery.$Properties
         * @property {Uint8Array|null} [conversationId] TypingDelivery conversationId
         * @property {Uint8Array|null} [accountId] TypingDelivery accountId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a TypingDelivery.
         * @memberof fh
         * @interface ITypingDelivery
         * @augments fh.TypingDelivery.$Properties
         * @deprecated Use fh.TypingDelivery.$Properties instead.
         */

        /**
         * Shape of a TypingDelivery.
         * @typedef {fh.TypingDelivery.$Properties} fh.TypingDelivery.$Shape
         */

        /**
         * Constructs a new TypingDelivery.
         * @memberof fh
         * @classdesc Represents a TypingDelivery.
         * @constructor
         * @param {fh.TypingDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const TypingDelivery = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * TypingDelivery conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.TypingDelivery
         * @instance
         */
        TypingDelivery.prototype.conversationId = $util.newBuffer([]);

        /**
         * TypingDelivery accountId.
         * @member {Uint8Array} accountId
         * @memberof fh.TypingDelivery
         * @instance
         */
        TypingDelivery.prototype.accountId = $util.newBuffer([]);

        /**
         * Creates a new TypingDelivery instance using the specified properties.
         * @function create
         * @memberof fh.TypingDelivery
         * @static
         * @param {fh.TypingDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.TypingDelivery} TypingDelivery instance
         * @type {{
         *   (properties: fh.TypingDelivery.$Shape): fh.TypingDelivery & fh.TypingDelivery.$Shape;
         *   (properties?: fh.TypingDelivery.$Properties): fh.TypingDelivery;
         * }}
         */
        TypingDelivery.create = function(properties) {
            return new TypingDelivery(properties);
        };

        /**
         * Encodes the specified TypingDelivery message. Does not implicitly {@link fh.TypingDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.TypingDelivery
         * @static
         * @param {fh.TypingDelivery.$Properties} message TypingDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TypingDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId") && message.accountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.accountId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified TypingDelivery message, length delimited. Does not implicitly {@link fh.TypingDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.TypingDelivery
         * @static
         * @param {fh.TypingDelivery.$Properties} message TypingDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        TypingDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a TypingDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.TypingDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.TypingDelivery & fh.TypingDelivery.$Shape} TypingDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TypingDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.TypingDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.accountId = value;
                        else
                            delete message.accountId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a TypingDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.TypingDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.TypingDelivery & fh.TypingDelivery.$Shape} TypingDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        TypingDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a TypingDelivery message.
         * @function verify
         * @memberof fh.TypingDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        TypingDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                if (!(message.accountId && typeof message.accountId.length === "number" || $util.isString(message.accountId)))
                    return "accountId: buffer expected";
            return null;
        };

        /**
         * Creates a TypingDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.TypingDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.TypingDelivery} TypingDelivery
         */
        TypingDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.TypingDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.TypingDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.TypingDelivery();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.accountId != null)
                if (object.accountId.length)
                    if (typeof object.accountId === "string")
                        $util.base64.decode(object.accountId, message.accountId = $util.newBuffer($util.base64.length(object.accountId)), 0);
                    else if (object.accountId.length >= 0)
                        message.accountId = object.accountId;
            return message;
        };

        /**
         * Creates a plain object from a TypingDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.TypingDelivery
         * @static
         * @param {fh.TypingDelivery} message TypingDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        TypingDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if (options.bytes === $String)
                    object.accountId = "";
                else {
                    object.accountId = [];
                    if (options.bytes !== $Array)
                        object.accountId = $util.newBuffer(object.accountId);
                }
            }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = options.bytes === $String ? $util.base64.encode(message.accountId, 0, message.accountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.accountId) : message.accountId;
            return object;
        };

        /**
         * Converts this TypingDelivery to JSON.
         * @function toJSON
         * @memberof fh.TypingDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        TypingDelivery.prototype.toJSON = function() {
            return TypingDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for TypingDelivery
         * @function getTypeUrl
         * @memberof fh.TypingDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        TypingDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.TypingDelivery";
        };

        return TypingDelivery;
    })();

    fh.ReadReceiptDelivery = (function() {

        /**
         * Properties of a ReadReceiptDelivery.
         * @typedef {Object} fh.ReadReceiptDelivery.$Properties
         * @property {Uint8Array|null} [conversationId] ReadReceiptDelivery conversationId
         * @property {Uint8Array|null} [accountId] ReadReceiptDelivery accountId
         * @property {number|Long|null} [lastReadAt] ReadReceiptDelivery lastReadAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ReadReceiptDelivery.
         * @memberof fh
         * @interface IReadReceiptDelivery
         * @augments fh.ReadReceiptDelivery.$Properties
         * @deprecated Use fh.ReadReceiptDelivery.$Properties instead.
         */

        /**
         * Shape of a ReadReceiptDelivery.
         * @typedef {fh.ReadReceiptDelivery.$Properties} fh.ReadReceiptDelivery.$Shape
         */

        /**
         * Constructs a new ReadReceiptDelivery.
         * @memberof fh
         * @classdesc Represents a ReadReceiptDelivery.
         * @constructor
         * @param {fh.ReadReceiptDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ReadReceiptDelivery = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ReadReceiptDelivery conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.ReadReceiptDelivery
         * @instance
         */
        ReadReceiptDelivery.prototype.conversationId = $util.newBuffer([]);

        /**
         * ReadReceiptDelivery accountId.
         * @member {Uint8Array} accountId
         * @memberof fh.ReadReceiptDelivery
         * @instance
         */
        ReadReceiptDelivery.prototype.accountId = $util.newBuffer([]);

        /**
         * ReadReceiptDelivery lastReadAt.
         * @member {number|Long} lastReadAt
         * @memberof fh.ReadReceiptDelivery
         * @instance
         */
        ReadReceiptDelivery.prototype.lastReadAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ReadReceiptDelivery instance using the specified properties.
         * @function create
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {fh.ReadReceiptDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.ReadReceiptDelivery} ReadReceiptDelivery instance
         * @type {{
         *   (properties: fh.ReadReceiptDelivery.$Shape): fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape;
         *   (properties?: fh.ReadReceiptDelivery.$Properties): fh.ReadReceiptDelivery;
         * }}
         */
        ReadReceiptDelivery.create = function(properties) {
            return new ReadReceiptDelivery(properties);
        };

        /**
         * Encodes the specified ReadReceiptDelivery message. Does not implicitly {@link fh.ReadReceiptDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {fh.ReadReceiptDelivery.$Properties} message ReadReceiptDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadReceiptDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId") && message.accountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.accountId);
            if (message.lastReadAt != null && $Object.hasOwnProperty.call(message, "lastReadAt") && (typeof message.lastReadAt === "object" ? message.lastReadAt.low || message.lastReadAt.high : message.lastReadAt !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.lastReadAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ReadReceiptDelivery message, length delimited. Does not implicitly {@link fh.ReadReceiptDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {fh.ReadReceiptDelivery.$Properties} message ReadReceiptDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ReadReceiptDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ReadReceiptDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape} ReadReceiptDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadReceiptDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ReadReceiptDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.accountId = value;
                        else
                            delete message.accountId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.lastReadAt = value;
                        else
                            delete message.lastReadAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ReadReceiptDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ReadReceiptDelivery & fh.ReadReceiptDelivery.$Shape} ReadReceiptDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ReadReceiptDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ReadReceiptDelivery message.
         * @function verify
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ReadReceiptDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                if (!(message.accountId && typeof message.accountId.length === "number" || $util.isString(message.accountId)))
                    return "accountId: buffer expected";
            if (message.lastReadAt != null && $Object.hasOwnProperty.call(message, "lastReadAt"))
                if (!$util.isInteger(message.lastReadAt) && !(message.lastReadAt && $util.isInteger(message.lastReadAt.low) && $util.isInteger(message.lastReadAt.high)))
                    return "lastReadAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a ReadReceiptDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ReadReceiptDelivery} ReadReceiptDelivery
         */
        ReadReceiptDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ReadReceiptDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ReadReceiptDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ReadReceiptDelivery();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.accountId != null)
                if (object.accountId.length)
                    if (typeof object.accountId === "string")
                        $util.base64.decode(object.accountId, message.accountId = $util.newBuffer($util.base64.length(object.accountId)), 0);
                    else if (object.accountId.length >= 0)
                        message.accountId = object.accountId;
            if (object.lastReadAt != null)
                if (typeof object.lastReadAt === "object" ? object.lastReadAt.low || object.lastReadAt.high : $Number(object.lastReadAt) !== 0)
                    if ($util.Long)
                        message.lastReadAt = $util.Long.fromValue(object.lastReadAt, false);
                    else if (typeof object.lastReadAt === "string")
                        message.lastReadAt = $parseInt(object.lastReadAt, 10);
                    else if (typeof object.lastReadAt === "number")
                        message.lastReadAt = object.lastReadAt;
                    else if (typeof object.lastReadAt === "object")
                        message.lastReadAt = new $util.LongBits(object.lastReadAt.low >>> 0, object.lastReadAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ReadReceiptDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {fh.ReadReceiptDelivery} message ReadReceiptDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ReadReceiptDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if (options.bytes === $String)
                    object.accountId = "";
                else {
                    object.accountId = [];
                    if (options.bytes !== $Array)
                        object.accountId = $util.newBuffer(object.accountId);
                }
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.lastReadAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.lastReadAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = options.bytes === $String ? $util.base64.encode(message.accountId, 0, message.accountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.accountId) : message.accountId;
            if (message.lastReadAt != null && $Object.hasOwnProperty.call(message, "lastReadAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.lastReadAt = typeof message.lastReadAt === "number" ? $BigInt(message.lastReadAt) : $util.Long.fromBits(message.lastReadAt.low >>> 0, message.lastReadAt.high >>> 0, false).toBigInt();
                else if (typeof message.lastReadAt === "number")
                    object.lastReadAt = options.longs === $String ? $String(message.lastReadAt) : message.lastReadAt;
                else
                    object.lastReadAt = options.longs === $String ? $util.Long.prototype.toString.call(message.lastReadAt) : options.longs === $Number ? new $util.LongBits(message.lastReadAt.low >>> 0, message.lastReadAt.high >>> 0).toNumber() : message.lastReadAt;
            return object;
        };

        /**
         * Converts this ReadReceiptDelivery to JSON.
         * @function toJSON
         * @memberof fh.ReadReceiptDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ReadReceiptDelivery.prototype.toJSON = function() {
            return ReadReceiptDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ReadReceiptDelivery
         * @function getTypeUrl
         * @memberof fh.ReadReceiptDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ReadReceiptDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ReadReceiptDelivery";
        };

        return ReadReceiptDelivery;
    })();

    fh.ConversationUpdatedDelivery = (function() {

        /**
         * Properties of a ConversationUpdatedDelivery.
         * @typedef {Object} fh.ConversationUpdatedDelivery.$Properties
         * @property {Uint8Array|null} [conversationId] ConversationUpdatedDelivery conversationId
         * @property {string|null} [title] ConversationUpdatedDelivery title
         * @property {string|null} [description] ConversationUpdatedDelivery description
         * @property {boolean|null} [isPublic] ConversationUpdatedDelivery isPublic
         * @property {boolean|null} [membersChanged] ConversationUpdatedDelivery membersChanged
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ConversationUpdatedDelivery.
         * @memberof fh
         * @interface IConversationUpdatedDelivery
         * @augments fh.ConversationUpdatedDelivery.$Properties
         * @deprecated Use fh.ConversationUpdatedDelivery.$Properties instead.
         */

        /**
         * Shape of a ConversationUpdatedDelivery.
         * @typedef {fh.ConversationUpdatedDelivery.$Properties} fh.ConversationUpdatedDelivery.$Shape
         */

        /**
         * Constructs a new ConversationUpdatedDelivery.
         * @memberof fh
         * @classdesc Represents a ConversationUpdatedDelivery.
         * @constructor
         * @param {fh.ConversationUpdatedDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ConversationUpdatedDelivery = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ConversationUpdatedDelivery conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.ConversationUpdatedDelivery
         * @instance
         */
        ConversationUpdatedDelivery.prototype.conversationId = $util.newBuffer([]);

        /**
         * ConversationUpdatedDelivery title.
         * @member {string|null|undefined} title
         * @memberof fh.ConversationUpdatedDelivery
         * @instance
         */
        ConversationUpdatedDelivery.prototype.title = null;

        /**
         * ConversationUpdatedDelivery description.
         * @member {string|null|undefined} description
         * @memberof fh.ConversationUpdatedDelivery
         * @instance
         */
        ConversationUpdatedDelivery.prototype.description = null;

        /**
         * ConversationUpdatedDelivery isPublic.
         * @member {boolean|null|undefined} isPublic
         * @memberof fh.ConversationUpdatedDelivery
         * @instance
         */
        ConversationUpdatedDelivery.prototype.isPublic = null;

        /**
         * ConversationUpdatedDelivery membersChanged.
         * @member {boolean} membersChanged
         * @memberof fh.ConversationUpdatedDelivery
         * @instance
         */
        ConversationUpdatedDelivery.prototype.membersChanged = false;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(ConversationUpdatedDelivery.prototype, "_title", {
            get: $util.oneOfGetter($oneOfFields = ["title"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(ConversationUpdatedDelivery.prototype, "_description", {
            get: $util.oneOfGetter($oneOfFields = ["description"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(ConversationUpdatedDelivery.prototype, "_isPublic", {
            get: $util.oneOfGetter($oneOfFields = ["isPublic"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new ConversationUpdatedDelivery instance using the specified properties.
         * @function create
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {fh.ConversationUpdatedDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.ConversationUpdatedDelivery} ConversationUpdatedDelivery instance
         * @type {{
         *   (properties: fh.ConversationUpdatedDelivery.$Shape): fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape;
         *   (properties?: fh.ConversationUpdatedDelivery.$Properties): fh.ConversationUpdatedDelivery;
         * }}
         */
        ConversationUpdatedDelivery.create = function(properties) {
            return new ConversationUpdatedDelivery(properties);
        };

        /**
         * Encodes the specified ConversationUpdatedDelivery message. Does not implicitly {@link fh.ConversationUpdatedDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {fh.ConversationUpdatedDelivery.$Properties} message ConversationUpdatedDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConversationUpdatedDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.title);
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.description);
            if (message.isPublic != null && $Object.hasOwnProperty.call(message, "isPublic"))
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.isPublic);
            if (message.membersChanged != null && $Object.hasOwnProperty.call(message, "membersChanged") && message.membersChanged !== false)
                writer.uint32(/* id 5, wireType 0 =*/40).bool(message.membersChanged);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ConversationUpdatedDelivery message, length delimited. Does not implicitly {@link fh.ConversationUpdatedDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {fh.ConversationUpdatedDelivery.$Properties} message ConversationUpdatedDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConversationUpdatedDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ConversationUpdatedDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape} ConversationUpdatedDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConversationUpdatedDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ConversationUpdatedDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.title = reader.stringVerify();
                        message._title = "title";
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.description = reader.stringVerify();
                        message._description = "description";
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        message.isPublic = reader.bool();
                        message._isPublic = "isPublic";
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.membersChanged = value;
                        else
                            delete message.membersChanged;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ConversationUpdatedDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ConversationUpdatedDelivery & fh.ConversationUpdatedDelivery.$Shape} ConversationUpdatedDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConversationUpdatedDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ConversationUpdatedDelivery message.
         * @function verify
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ConversationUpdatedDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.title != null && $Object.hasOwnProperty.call(message, "title")) {
                properties._title = 1;
                if (!$util.isString(message.title))
                    return "title: string expected";
            }
            if (message.description != null && $Object.hasOwnProperty.call(message, "description")) {
                properties._description = 1;
                if (!$util.isString(message.description))
                    return "description: string expected";
            }
            if (message.isPublic != null && $Object.hasOwnProperty.call(message, "isPublic")) {
                properties._isPublic = 1;
                if (typeof message.isPublic !== "boolean")
                    return "isPublic: boolean expected";
            }
            if (message.membersChanged != null && $Object.hasOwnProperty.call(message, "membersChanged"))
                if (typeof message.membersChanged !== "boolean")
                    return "membersChanged: boolean expected";
            return null;
        };

        /**
         * Creates a ConversationUpdatedDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ConversationUpdatedDelivery} ConversationUpdatedDelivery
         */
        ConversationUpdatedDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ConversationUpdatedDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ConversationUpdatedDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ConversationUpdatedDelivery();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.title != null)
                message.title = $String(object.title);
            if (object.description != null)
                message.description = $String(object.description);
            if (object.isPublic != null)
                message.isPublic = $Boolean(object.isPublic);
            if (object.membersChanged != null)
                if (object.membersChanged)
                    message.membersChanged = $Boolean(object.membersChanged);
            return message;
        };

        /**
         * Creates a plain object from a ConversationUpdatedDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {fh.ConversationUpdatedDelivery} message ConversationUpdatedDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ConversationUpdatedDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                object.membersChanged = false;
            }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.title != null && $Object.hasOwnProperty.call(message, "title"))
                object.title = message.title;
            if (message.description != null && $Object.hasOwnProperty.call(message, "description"))
                object.description = message.description;
            if (message.isPublic != null && $Object.hasOwnProperty.call(message, "isPublic"))
                object.isPublic = message.isPublic;
            if (message.membersChanged != null && $Object.hasOwnProperty.call(message, "membersChanged"))
                object.membersChanged = message.membersChanged;
            return object;
        };

        /**
         * Converts this ConversationUpdatedDelivery to JSON.
         * @function toJSON
         * @memberof fh.ConversationUpdatedDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ConversationUpdatedDelivery.prototype.toJSON = function() {
            return ConversationUpdatedDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ConversationUpdatedDelivery
         * @function getTypeUrl
         * @memberof fh.ConversationUpdatedDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ConversationUpdatedDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ConversationUpdatedDelivery";
        };

        return ConversationUpdatedDelivery;
    })();

    fh.HistoryRequest = (function() {

        /**
         * Properties of a HistoryRequest.
         * @typedef {Object} fh.HistoryRequest.$Properties
         * @property {number|null} [targetDeviceNumber] HistoryRequest targetDeviceNumber
         * @property {Array.<Uint8Array>|null} [conversationIds] HistoryRequest conversationIds
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a HistoryRequest.
         * @memberof fh
         * @interface IHistoryRequest
         * @augments fh.HistoryRequest.$Properties
         * @deprecated Use fh.HistoryRequest.$Properties instead.
         */

        /**
         * Shape of a HistoryRequest.
         * @typedef {fh.HistoryRequest.$Properties} fh.HistoryRequest.$Shape
         */

        /**
         * Constructs a new HistoryRequest.
         * @memberof fh
         * @classdesc Represents a HistoryRequest.
         * @constructor
         * @param {fh.HistoryRequest.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const HistoryRequest = function (properties) {
            this.conversationIds = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * HistoryRequest targetDeviceNumber.
         * @member {number} targetDeviceNumber
         * @memberof fh.HistoryRequest
         * @instance
         */
        HistoryRequest.prototype.targetDeviceNumber = 0;

        /**
         * HistoryRequest conversationIds.
         * @member {Array.<Uint8Array>} conversationIds
         * @memberof fh.HistoryRequest
         * @instance
         */
        HistoryRequest.prototype.conversationIds = $util.emptyArray;

        /**
         * Creates a new HistoryRequest instance using the specified properties.
         * @function create
         * @memberof fh.HistoryRequest
         * @static
         * @param {fh.HistoryRequest.$Properties=} [properties] Properties to set
         * @returns {fh.HistoryRequest} HistoryRequest instance
         * @type {{
         *   (properties: fh.HistoryRequest.$Shape): fh.HistoryRequest & fh.HistoryRequest.$Shape;
         *   (properties?: fh.HistoryRequest.$Properties): fh.HistoryRequest;
         * }}
         */
        HistoryRequest.create = function(properties) {
            return new HistoryRequest(properties);
        };

        /**
         * Encodes the specified HistoryRequest message. Does not implicitly {@link fh.HistoryRequest.verify|verify} messages.
         * @function encode
         * @memberof fh.HistoryRequest
         * @static
         * @param {fh.HistoryRequest.$Properties} message HistoryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HistoryRequest.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.targetDeviceNumber != null && $Object.hasOwnProperty.call(message, "targetDeviceNumber") && message.targetDeviceNumber !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.targetDeviceNumber);
            if (message.conversationIds != null && message.conversationIds.length)
                for (let i = 0; i < message.conversationIds.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.conversationIds[i]);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified HistoryRequest message, length delimited. Does not implicitly {@link fh.HistoryRequest.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.HistoryRequest
         * @static
         * @param {fh.HistoryRequest.$Properties} message HistoryRequest message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HistoryRequest.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a HistoryRequest message from the specified reader or buffer.
         * @function decode
         * @memberof fh.HistoryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.HistoryRequest & fh.HistoryRequest.$Shape} HistoryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HistoryRequest.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.HistoryRequest();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.targetDeviceNumber = value;
                        else
                            delete message.targetDeviceNumber;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if (!(message.conversationIds && message.conversationIds.length))
                            message.conversationIds = [];
                        message.conversationIds.push(reader.bytes());
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a HistoryRequest message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.HistoryRequest
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.HistoryRequest & fh.HistoryRequest.$Shape} HistoryRequest
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HistoryRequest.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HistoryRequest message.
         * @function verify
         * @memberof fh.HistoryRequest
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HistoryRequest.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.targetDeviceNumber != null && $Object.hasOwnProperty.call(message, "targetDeviceNumber"))
                if (!$util.isInteger(message.targetDeviceNumber))
                    return "targetDeviceNumber: integer expected";
            if (message.conversationIds != null && $Object.hasOwnProperty.call(message, "conversationIds")) {
                if (!$Array.isArray(message.conversationIds))
                    return "conversationIds: array expected";
                for (let i = 0; i < message.conversationIds.length; ++i)
                    if (!(message.conversationIds[i] && typeof message.conversationIds[i].length === "number" || $util.isString(message.conversationIds[i])))
                        return "conversationIds: buffer[] expected";
            }
            return null;
        };

        /**
         * Creates a HistoryRequest message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.HistoryRequest
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.HistoryRequest} HistoryRequest
         */
        HistoryRequest.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.HistoryRequest)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.HistoryRequest: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.HistoryRequest();
            if (object.targetDeviceNumber != null)
                if ($Number(object.targetDeviceNumber) !== 0)
                    message.targetDeviceNumber = object.targetDeviceNumber >>> 0;
            if (object.conversationIds) {
                if (!$Array.isArray(object.conversationIds))
                    throw $TypeError(".fh.HistoryRequest.conversationIds: array expected");
                message.conversationIds = $Array(object.conversationIds.length);
                for (let i = 0; i < object.conversationIds.length; ++i)
                    if (typeof object.conversationIds[i] === "string")
                        $util.base64.decode(object.conversationIds[i], message.conversationIds[i] = $util.newBuffer($util.base64.length(object.conversationIds[i])), 0);
                    else if (object.conversationIds[i].length >= 0)
                        message.conversationIds[i] = object.conversationIds[i];
            }
            return message;
        };

        /**
         * Creates a plain object from a HistoryRequest message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.HistoryRequest
         * @static
         * @param {fh.HistoryRequest} message HistoryRequest
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HistoryRequest.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.conversationIds = [];
            if (options.defaults)
                object.targetDeviceNumber = 0;
            if (message.targetDeviceNumber != null && $Object.hasOwnProperty.call(message, "targetDeviceNumber"))
                object.targetDeviceNumber = message.targetDeviceNumber;
            if (message.conversationIds && message.conversationIds.length) {
                object.conversationIds = $Array(message.conversationIds.length);
                for (let j = 0; j < message.conversationIds.length; ++j)
                    object.conversationIds[j] = options.bytes === $String ? $util.base64.encode(message.conversationIds[j], 0, message.conversationIds[j].length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationIds[j]) : message.conversationIds[j];
            }
            return object;
        };

        /**
         * Converts this HistoryRequest to JSON.
         * @function toJSON
         * @memberof fh.HistoryRequest
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HistoryRequest.prototype.toJSON = function() {
            return HistoryRequest.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for HistoryRequest
         * @function getTypeUrl
         * @memberof fh.HistoryRequest
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        HistoryRequest.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.HistoryRequest";
        };

        return HistoryRequest;
    })();

    fh.HistoryRequestRelay = (function() {

        /**
         * Properties of a HistoryRequestRelay.
         * @typedef {Object} fh.HistoryRequestRelay.$Properties
         * @property {number|null} [fromDeviceNumber] HistoryRequestRelay fromDeviceNumber
         * @property {Array.<Uint8Array>|null} [conversationIds] HistoryRequestRelay conversationIds
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a HistoryRequestRelay.
         * @memberof fh
         * @interface IHistoryRequestRelay
         * @augments fh.HistoryRequestRelay.$Properties
         * @deprecated Use fh.HistoryRequestRelay.$Properties instead.
         */

        /**
         * Shape of a HistoryRequestRelay.
         * @typedef {fh.HistoryRequestRelay.$Properties} fh.HistoryRequestRelay.$Shape
         */

        /**
         * Constructs a new HistoryRequestRelay.
         * @memberof fh
         * @classdesc Represents a HistoryRequestRelay.
         * @constructor
         * @param {fh.HistoryRequestRelay.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const HistoryRequestRelay = function (properties) {
            this.conversationIds = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * HistoryRequestRelay fromDeviceNumber.
         * @member {number} fromDeviceNumber
         * @memberof fh.HistoryRequestRelay
         * @instance
         */
        HistoryRequestRelay.prototype.fromDeviceNumber = 0;

        /**
         * HistoryRequestRelay conversationIds.
         * @member {Array.<Uint8Array>} conversationIds
         * @memberof fh.HistoryRequestRelay
         * @instance
         */
        HistoryRequestRelay.prototype.conversationIds = $util.emptyArray;

        /**
         * Creates a new HistoryRequestRelay instance using the specified properties.
         * @function create
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {fh.HistoryRequestRelay.$Properties=} [properties] Properties to set
         * @returns {fh.HistoryRequestRelay} HistoryRequestRelay instance
         * @type {{
         *   (properties: fh.HistoryRequestRelay.$Shape): fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape;
         *   (properties?: fh.HistoryRequestRelay.$Properties): fh.HistoryRequestRelay;
         * }}
         */
        HistoryRequestRelay.create = function(properties) {
            return new HistoryRequestRelay(properties);
        };

        /**
         * Encodes the specified HistoryRequestRelay message. Does not implicitly {@link fh.HistoryRequestRelay.verify|verify} messages.
         * @function encode
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {fh.HistoryRequestRelay.$Properties} message HistoryRequestRelay message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HistoryRequestRelay.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.fromDeviceNumber != null && $Object.hasOwnProperty.call(message, "fromDeviceNumber") && message.fromDeviceNumber !== 0)
                writer.uint32(/* id 1, wireType 0 =*/8).uint32(message.fromDeviceNumber);
            if (message.conversationIds != null && message.conversationIds.length)
                for (let i = 0; i < message.conversationIds.length; ++i)
                    writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.conversationIds[i]);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified HistoryRequestRelay message, length delimited. Does not implicitly {@link fh.HistoryRequestRelay.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {fh.HistoryRequestRelay.$Properties} message HistoryRequestRelay message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        HistoryRequestRelay.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a HistoryRequestRelay message from the specified reader or buffer.
         * @function decode
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape} HistoryRequestRelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HistoryRequestRelay.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.HistoryRequestRelay();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.fromDeviceNumber = value;
                        else
                            delete message.fromDeviceNumber;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if (!(message.conversationIds && message.conversationIds.length))
                            message.conversationIds = [];
                        message.conversationIds.push(reader.bytes());
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a HistoryRequestRelay message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.HistoryRequestRelay & fh.HistoryRequestRelay.$Shape} HistoryRequestRelay
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        HistoryRequestRelay.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a HistoryRequestRelay message.
         * @function verify
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        HistoryRequestRelay.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.fromDeviceNumber != null && $Object.hasOwnProperty.call(message, "fromDeviceNumber"))
                if (!$util.isInteger(message.fromDeviceNumber))
                    return "fromDeviceNumber: integer expected";
            if (message.conversationIds != null && $Object.hasOwnProperty.call(message, "conversationIds")) {
                if (!$Array.isArray(message.conversationIds))
                    return "conversationIds: array expected";
                for (let i = 0; i < message.conversationIds.length; ++i)
                    if (!(message.conversationIds[i] && typeof message.conversationIds[i].length === "number" || $util.isString(message.conversationIds[i])))
                        return "conversationIds: buffer[] expected";
            }
            return null;
        };

        /**
         * Creates a HistoryRequestRelay message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.HistoryRequestRelay} HistoryRequestRelay
         */
        HistoryRequestRelay.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.HistoryRequestRelay)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.HistoryRequestRelay: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.HistoryRequestRelay();
            if (object.fromDeviceNumber != null)
                if ($Number(object.fromDeviceNumber) !== 0)
                    message.fromDeviceNumber = object.fromDeviceNumber >>> 0;
            if (object.conversationIds) {
                if (!$Array.isArray(object.conversationIds))
                    throw $TypeError(".fh.HistoryRequestRelay.conversationIds: array expected");
                message.conversationIds = $Array(object.conversationIds.length);
                for (let i = 0; i < object.conversationIds.length; ++i)
                    if (typeof object.conversationIds[i] === "string")
                        $util.base64.decode(object.conversationIds[i], message.conversationIds[i] = $util.newBuffer($util.base64.length(object.conversationIds[i])), 0);
                    else if (object.conversationIds[i].length >= 0)
                        message.conversationIds[i] = object.conversationIds[i];
            }
            return message;
        };

        /**
         * Creates a plain object from a HistoryRequestRelay message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {fh.HistoryRequestRelay} message HistoryRequestRelay
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        HistoryRequestRelay.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults)
                object.conversationIds = [];
            if (options.defaults)
                object.fromDeviceNumber = 0;
            if (message.fromDeviceNumber != null && $Object.hasOwnProperty.call(message, "fromDeviceNumber"))
                object.fromDeviceNumber = message.fromDeviceNumber;
            if (message.conversationIds && message.conversationIds.length) {
                object.conversationIds = $Array(message.conversationIds.length);
                for (let j = 0; j < message.conversationIds.length; ++j)
                    object.conversationIds[j] = options.bytes === $String ? $util.base64.encode(message.conversationIds[j], 0, message.conversationIds[j].length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationIds[j]) : message.conversationIds[j];
            }
            return object;
        };

        /**
         * Converts this HistoryRequestRelay to JSON.
         * @function toJSON
         * @memberof fh.HistoryRequestRelay
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        HistoryRequestRelay.prototype.toJSON = function() {
            return HistoryRequestRelay.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for HistoryRequestRelay
         * @function getTypeUrl
         * @memberof fh.HistoryRequestRelay
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        HistoryRequestRelay.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.HistoryRequestRelay";
        };

        return HistoryRequestRelay;
    })();

    fh.Nudge = (function() {

        /**
         * Properties of a Nudge.
         * @typedef {Object} fh.Nudge.$Properties
         * @property {Uint8Array|null} [conversationId] Nudge conversationId
         * @property {Uint8Array|null} [targetAccountId] Nudge targetAccountId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a Nudge.
         * @memberof fh
         * @interface INudge
         * @augments fh.Nudge.$Properties
         * @deprecated Use fh.Nudge.$Properties instead.
         */

        /**
         * Shape of a Nudge.
         * @typedef {fh.Nudge.$Properties} fh.Nudge.$Shape
         */

        /**
         * Constructs a new Nudge.
         * @memberof fh
         * @classdesc Represents a Nudge.
         * @constructor
         * @param {fh.Nudge.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const Nudge = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * Nudge conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.Nudge
         * @instance
         */
        Nudge.prototype.conversationId = $util.newBuffer([]);

        /**
         * Nudge targetAccountId.
         * @member {Uint8Array} targetAccountId
         * @memberof fh.Nudge
         * @instance
         */
        Nudge.prototype.targetAccountId = $util.newBuffer([]);

        /**
         * Creates a new Nudge instance using the specified properties.
         * @function create
         * @memberof fh.Nudge
         * @static
         * @param {fh.Nudge.$Properties=} [properties] Properties to set
         * @returns {fh.Nudge} Nudge instance
         * @type {{
         *   (properties: fh.Nudge.$Shape): fh.Nudge & fh.Nudge.$Shape;
         *   (properties?: fh.Nudge.$Properties): fh.Nudge;
         * }}
         */
        Nudge.create = function(properties) {
            return new Nudge(properties);
        };

        /**
         * Encodes the specified Nudge message. Does not implicitly {@link fh.Nudge.verify|verify} messages.
         * @function encode
         * @memberof fh.Nudge
         * @static
         * @param {fh.Nudge.$Properties} message Nudge message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Nudge.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.targetAccountId != null && $Object.hasOwnProperty.call(message, "targetAccountId") && message.targetAccountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.targetAccountId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified Nudge message, length delimited. Does not implicitly {@link fh.Nudge.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.Nudge
         * @static
         * @param {fh.Nudge.$Properties} message Nudge message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        Nudge.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a Nudge message from the specified reader or buffer.
         * @function decode
         * @memberof fh.Nudge
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.Nudge & fh.Nudge.$Shape} Nudge
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Nudge.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.Nudge();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.targetAccountId = value;
                        else
                            delete message.targetAccountId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a Nudge message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.Nudge
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.Nudge & fh.Nudge.$Shape} Nudge
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        Nudge.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a Nudge message.
         * @function verify
         * @memberof fh.Nudge
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        Nudge.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.targetAccountId != null && $Object.hasOwnProperty.call(message, "targetAccountId"))
                if (!(message.targetAccountId && typeof message.targetAccountId.length === "number" || $util.isString(message.targetAccountId)))
                    return "targetAccountId: buffer expected";
            return null;
        };

        /**
         * Creates a Nudge message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.Nudge
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.Nudge} Nudge
         */
        Nudge.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.Nudge)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.Nudge: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.Nudge();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.targetAccountId != null)
                if (object.targetAccountId.length)
                    if (typeof object.targetAccountId === "string")
                        $util.base64.decode(object.targetAccountId, message.targetAccountId = $util.newBuffer($util.base64.length(object.targetAccountId)), 0);
                    else if (object.targetAccountId.length >= 0)
                        message.targetAccountId = object.targetAccountId;
            return message;
        };

        /**
         * Creates a plain object from a Nudge message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.Nudge
         * @static
         * @param {fh.Nudge} message Nudge
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        Nudge.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if (options.bytes === $String)
                    object.targetAccountId = "";
                else {
                    object.targetAccountId = [];
                    if (options.bytes !== $Array)
                        object.targetAccountId = $util.newBuffer(object.targetAccountId);
                }
            }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.targetAccountId != null && $Object.hasOwnProperty.call(message, "targetAccountId"))
                object.targetAccountId = options.bytes === $String ? $util.base64.encode(message.targetAccountId, 0, message.targetAccountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.targetAccountId) : message.targetAccountId;
            return object;
        };

        /**
         * Converts this Nudge to JSON.
         * @function toJSON
         * @memberof fh.Nudge
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        Nudge.prototype.toJSON = function() {
            return Nudge.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for Nudge
         * @function getTypeUrl
         * @memberof fh.Nudge
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        Nudge.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.Nudge";
        };

        return Nudge;
    })();

    fh.NudgeDelivery = (function() {

        /**
         * Properties of a NudgeDelivery.
         * @typedef {Object} fh.NudgeDelivery.$Properties
         * @property {Uint8Array|null} [conversationId] NudgeDelivery conversationId
         * @property {Uint8Array|null} [fromAccountId] NudgeDelivery fromAccountId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a NudgeDelivery.
         * @memberof fh
         * @interface INudgeDelivery
         * @augments fh.NudgeDelivery.$Properties
         * @deprecated Use fh.NudgeDelivery.$Properties instead.
         */

        /**
         * Shape of a NudgeDelivery.
         * @typedef {fh.NudgeDelivery.$Properties} fh.NudgeDelivery.$Shape
         */

        /**
         * Constructs a new NudgeDelivery.
         * @memberof fh
         * @classdesc Represents a NudgeDelivery.
         * @constructor
         * @param {fh.NudgeDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const NudgeDelivery = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * NudgeDelivery conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.NudgeDelivery
         * @instance
         */
        NudgeDelivery.prototype.conversationId = $util.newBuffer([]);

        /**
         * NudgeDelivery fromAccountId.
         * @member {Uint8Array} fromAccountId
         * @memberof fh.NudgeDelivery
         * @instance
         */
        NudgeDelivery.prototype.fromAccountId = $util.newBuffer([]);

        /**
         * Creates a new NudgeDelivery instance using the specified properties.
         * @function create
         * @memberof fh.NudgeDelivery
         * @static
         * @param {fh.NudgeDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.NudgeDelivery} NudgeDelivery instance
         * @type {{
         *   (properties: fh.NudgeDelivery.$Shape): fh.NudgeDelivery & fh.NudgeDelivery.$Shape;
         *   (properties?: fh.NudgeDelivery.$Properties): fh.NudgeDelivery;
         * }}
         */
        NudgeDelivery.create = function(properties) {
            return new NudgeDelivery(properties);
        };

        /**
         * Encodes the specified NudgeDelivery message. Does not implicitly {@link fh.NudgeDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.NudgeDelivery
         * @static
         * @param {fh.NudgeDelivery.$Properties} message NudgeDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NudgeDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.fromAccountId != null && $Object.hasOwnProperty.call(message, "fromAccountId") && message.fromAccountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.fromAccountId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified NudgeDelivery message, length delimited. Does not implicitly {@link fh.NudgeDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.NudgeDelivery
         * @static
         * @param {fh.NudgeDelivery.$Properties} message NudgeDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NudgeDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a NudgeDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.NudgeDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.NudgeDelivery & fh.NudgeDelivery.$Shape} NudgeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NudgeDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.NudgeDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.fromAccountId = value;
                        else
                            delete message.fromAccountId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a NudgeDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.NudgeDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.NudgeDelivery & fh.NudgeDelivery.$Shape} NudgeDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NudgeDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a NudgeDelivery message.
         * @function verify
         * @memberof fh.NudgeDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        NudgeDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.fromAccountId != null && $Object.hasOwnProperty.call(message, "fromAccountId"))
                if (!(message.fromAccountId && typeof message.fromAccountId.length === "number" || $util.isString(message.fromAccountId)))
                    return "fromAccountId: buffer expected";
            return null;
        };

        /**
         * Creates a NudgeDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.NudgeDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.NudgeDelivery} NudgeDelivery
         */
        NudgeDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.NudgeDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.NudgeDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.NudgeDelivery();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.fromAccountId != null)
                if (object.fromAccountId.length)
                    if (typeof object.fromAccountId === "string")
                        $util.base64.decode(object.fromAccountId, message.fromAccountId = $util.newBuffer($util.base64.length(object.fromAccountId)), 0);
                    else if (object.fromAccountId.length >= 0)
                        message.fromAccountId = object.fromAccountId;
            return message;
        };

        /**
         * Creates a plain object from a NudgeDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.NudgeDelivery
         * @static
         * @param {fh.NudgeDelivery} message NudgeDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        NudgeDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if (options.bytes === $String)
                    object.fromAccountId = "";
                else {
                    object.fromAccountId = [];
                    if (options.bytes !== $Array)
                        object.fromAccountId = $util.newBuffer(object.fromAccountId);
                }
            }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.fromAccountId != null && $Object.hasOwnProperty.call(message, "fromAccountId"))
                object.fromAccountId = options.bytes === $String ? $util.base64.encode(message.fromAccountId, 0, message.fromAccountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.fromAccountId) : message.fromAccountId;
            return object;
        };

        /**
         * Converts this NudgeDelivery to JSON.
         * @function toJSON
         * @memberof fh.NudgeDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        NudgeDelivery.prototype.toJSON = function() {
            return NudgeDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for NudgeDelivery
         * @function getTypeUrl
         * @memberof fh.NudgeDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        NudgeDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.NudgeDelivery";
        };

        return NudgeDelivery;
    })();

    fh.NudgeResult = (function() {

        /**
         * Properties of a NudgeResult.
         * @typedef {Object} fh.NudgeResult.$Properties
         * @property {boolean|null} [delivered] NudgeResult delivered
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a NudgeResult.
         * @memberof fh
         * @interface INudgeResult
         * @augments fh.NudgeResult.$Properties
         * @deprecated Use fh.NudgeResult.$Properties instead.
         */

        /**
         * Shape of a NudgeResult.
         * @typedef {fh.NudgeResult.$Properties} fh.NudgeResult.$Shape
         */

        /**
         * Constructs a new NudgeResult.
         * @memberof fh
         * @classdesc Represents a NudgeResult.
         * @constructor
         * @param {fh.NudgeResult.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const NudgeResult = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * NudgeResult delivered.
         * @member {boolean} delivered
         * @memberof fh.NudgeResult
         * @instance
         */
        NudgeResult.prototype.delivered = false;

        /**
         * Creates a new NudgeResult instance using the specified properties.
         * @function create
         * @memberof fh.NudgeResult
         * @static
         * @param {fh.NudgeResult.$Properties=} [properties] Properties to set
         * @returns {fh.NudgeResult} NudgeResult instance
         * @type {{
         *   (properties: fh.NudgeResult.$Shape): fh.NudgeResult & fh.NudgeResult.$Shape;
         *   (properties?: fh.NudgeResult.$Properties): fh.NudgeResult;
         * }}
         */
        NudgeResult.create = function(properties) {
            return new NudgeResult(properties);
        };

        /**
         * Encodes the specified NudgeResult message. Does not implicitly {@link fh.NudgeResult.verify|verify} messages.
         * @function encode
         * @memberof fh.NudgeResult
         * @static
         * @param {fh.NudgeResult.$Properties} message NudgeResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NudgeResult.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.delivered != null && $Object.hasOwnProperty.call(message, "delivered") && message.delivered !== false)
                writer.uint32(/* id 1, wireType 0 =*/8).bool(message.delivered);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified NudgeResult message, length delimited. Does not implicitly {@link fh.NudgeResult.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.NudgeResult
         * @static
         * @param {fh.NudgeResult.$Properties} message NudgeResult message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        NudgeResult.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a NudgeResult message from the specified reader or buffer.
         * @function decode
         * @memberof fh.NudgeResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.NudgeResult & fh.NudgeResult.$Shape} NudgeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NudgeResult.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.NudgeResult();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.delivered = value;
                        else
                            delete message.delivered;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a NudgeResult message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.NudgeResult
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.NudgeResult & fh.NudgeResult.$Shape} NudgeResult
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        NudgeResult.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a NudgeResult message.
         * @function verify
         * @memberof fh.NudgeResult
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        NudgeResult.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.delivered != null && $Object.hasOwnProperty.call(message, "delivered"))
                if (typeof message.delivered !== "boolean")
                    return "delivered: boolean expected";
            return null;
        };

        /**
         * Creates a NudgeResult message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.NudgeResult
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.NudgeResult} NudgeResult
         */
        NudgeResult.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.NudgeResult)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.NudgeResult: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.NudgeResult();
            if (object.delivered != null)
                if (object.delivered)
                    message.delivered = $Boolean(object.delivered);
            return message;
        };

        /**
         * Creates a plain object from a NudgeResult message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.NudgeResult
         * @static
         * @param {fh.NudgeResult} message NudgeResult
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        NudgeResult.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                object.delivered = false;
            if (message.delivered != null && $Object.hasOwnProperty.call(message, "delivered"))
                object.delivered = message.delivered;
            return object;
        };

        /**
         * Converts this NudgeResult to JSON.
         * @function toJSON
         * @memberof fh.NudgeResult
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        NudgeResult.prototype.toJSON = function() {
            return NudgeResult.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for NudgeResult
         * @function getTypeUrl
         * @memberof fh.NudgeResult
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        NudgeResult.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.NudgeResult";
        };

        return NudgeResult;
    })();

    fh.ConversationExpiredDelivery = (function() {

        /**
         * Properties of a ConversationExpiredDelivery.
         * @typedef {Object} fh.ConversationExpiredDelivery.$Properties
         * @property {Uint8Array|null} [conversationId] ConversationExpiredDelivery conversationId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ConversationExpiredDelivery.
         * @memberof fh
         * @interface IConversationExpiredDelivery
         * @augments fh.ConversationExpiredDelivery.$Properties
         * @deprecated Use fh.ConversationExpiredDelivery.$Properties instead.
         */

        /**
         * Shape of a ConversationExpiredDelivery.
         * @typedef {fh.ConversationExpiredDelivery.$Properties} fh.ConversationExpiredDelivery.$Shape
         */

        /**
         * Constructs a new ConversationExpiredDelivery.
         * @memberof fh
         * @classdesc Represents a ConversationExpiredDelivery.
         * @constructor
         * @param {fh.ConversationExpiredDelivery.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ConversationExpiredDelivery = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ConversationExpiredDelivery conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.ConversationExpiredDelivery
         * @instance
         */
        ConversationExpiredDelivery.prototype.conversationId = $util.newBuffer([]);

        /**
         * Creates a new ConversationExpiredDelivery instance using the specified properties.
         * @function create
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {fh.ConversationExpiredDelivery.$Properties=} [properties] Properties to set
         * @returns {fh.ConversationExpiredDelivery} ConversationExpiredDelivery instance
         * @type {{
         *   (properties: fh.ConversationExpiredDelivery.$Shape): fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape;
         *   (properties?: fh.ConversationExpiredDelivery.$Properties): fh.ConversationExpiredDelivery;
         * }}
         */
        ConversationExpiredDelivery.create = function(properties) {
            return new ConversationExpiredDelivery(properties);
        };

        /**
         * Encodes the specified ConversationExpiredDelivery message. Does not implicitly {@link fh.ConversationExpiredDelivery.verify|verify} messages.
         * @function encode
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {fh.ConversationExpiredDelivery.$Properties} message ConversationExpiredDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConversationExpiredDelivery.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ConversationExpiredDelivery message, length delimited. Does not implicitly {@link fh.ConversationExpiredDelivery.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {fh.ConversationExpiredDelivery.$Properties} message ConversationExpiredDelivery message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ConversationExpiredDelivery.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ConversationExpiredDelivery message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape} ConversationExpiredDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConversationExpiredDelivery.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ConversationExpiredDelivery();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ConversationExpiredDelivery message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ConversationExpiredDelivery & fh.ConversationExpiredDelivery.$Shape} ConversationExpiredDelivery
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ConversationExpiredDelivery.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ConversationExpiredDelivery message.
         * @function verify
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ConversationExpiredDelivery.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            return null;
        };

        /**
         * Creates a ConversationExpiredDelivery message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ConversationExpiredDelivery} ConversationExpiredDelivery
         */
        ConversationExpiredDelivery.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ConversationExpiredDelivery)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ConversationExpiredDelivery: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ConversationExpiredDelivery();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            return message;
        };

        /**
         * Creates a plain object from a ConversationExpiredDelivery message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {fh.ConversationExpiredDelivery} message ConversationExpiredDelivery
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ConversationExpiredDelivery.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            return object;
        };

        /**
         * Converts this ConversationExpiredDelivery to JSON.
         * @function toJSON
         * @memberof fh.ConversationExpiredDelivery
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ConversationExpiredDelivery.prototype.toJSON = function() {
            return ConversationExpiredDelivery.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ConversationExpiredDelivery
         * @function getTypeUrl
         * @memberof fh.ConversationExpiredDelivery
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ConversationExpiredDelivery.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ConversationExpiredDelivery";
        };

        return ConversationExpiredDelivery;
    })();

    fh.ScheduledEnvelopeCreated = (function() {

        /**
         * Properties of a ScheduledEnvelopeCreated.
         * @typedef {Object} fh.ScheduledEnvelopeCreated.$Properties
         * @property {Uint8Array|null} [envelopeId] ScheduledEnvelopeCreated envelopeId
         * @property {Uint8Array|null} [conversationId] ScheduledEnvelopeCreated conversationId
         * @property {number|Long|null} [sendAt] ScheduledEnvelopeCreated sendAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ScheduledEnvelopeCreated.
         * @memberof fh
         * @interface IScheduledEnvelopeCreated
         * @augments fh.ScheduledEnvelopeCreated.$Properties
         * @deprecated Use fh.ScheduledEnvelopeCreated.$Properties instead.
         */

        /**
         * Shape of a ScheduledEnvelopeCreated.
         * @typedef {fh.ScheduledEnvelopeCreated.$Properties} fh.ScheduledEnvelopeCreated.$Shape
         */

        /**
         * Constructs a new ScheduledEnvelopeCreated.
         * @memberof fh
         * @classdesc Represents a ScheduledEnvelopeCreated.
         * @constructor
         * @param {fh.ScheduledEnvelopeCreated.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ScheduledEnvelopeCreated = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ScheduledEnvelopeCreated envelopeId.
         * @member {Uint8Array} envelopeId
         * @memberof fh.ScheduledEnvelopeCreated
         * @instance
         */
        ScheduledEnvelopeCreated.prototype.envelopeId = $util.newBuffer([]);

        /**
         * ScheduledEnvelopeCreated conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.ScheduledEnvelopeCreated
         * @instance
         */
        ScheduledEnvelopeCreated.prototype.conversationId = $util.newBuffer([]);

        /**
         * ScheduledEnvelopeCreated sendAt.
         * @member {number|Long} sendAt
         * @memberof fh.ScheduledEnvelopeCreated
         * @instance
         */
        ScheduledEnvelopeCreated.prototype.sendAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new ScheduledEnvelopeCreated instance using the specified properties.
         * @function create
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {fh.ScheduledEnvelopeCreated.$Properties=} [properties] Properties to set
         * @returns {fh.ScheduledEnvelopeCreated} ScheduledEnvelopeCreated instance
         * @type {{
         *   (properties: fh.ScheduledEnvelopeCreated.$Shape): fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape;
         *   (properties?: fh.ScheduledEnvelopeCreated.$Properties): fh.ScheduledEnvelopeCreated;
         * }}
         */
        ScheduledEnvelopeCreated.create = function(properties) {
            return new ScheduledEnvelopeCreated(properties);
        };

        /**
         * Encodes the specified ScheduledEnvelopeCreated message. Does not implicitly {@link fh.ScheduledEnvelopeCreated.verify|verify} messages.
         * @function encode
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {fh.ScheduledEnvelopeCreated.$Properties} message ScheduledEnvelopeCreated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ScheduledEnvelopeCreated.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId") && message.envelopeId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.envelopeId);
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.conversationId);
            if (message.sendAt != null && $Object.hasOwnProperty.call(message, "sendAt") && (typeof message.sendAt === "object" ? message.sendAt.low || message.sendAt.high : message.sendAt !== 0))
                writer.uint32(/* id 3, wireType 0 =*/24).int64(message.sendAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ScheduledEnvelopeCreated message, length delimited. Does not implicitly {@link fh.ScheduledEnvelopeCreated.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {fh.ScheduledEnvelopeCreated.$Properties} message ScheduledEnvelopeCreated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ScheduledEnvelopeCreated.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ScheduledEnvelopeCreated message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape} ScheduledEnvelopeCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ScheduledEnvelopeCreated.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ScheduledEnvelopeCreated();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.envelopeId = value;
                        else
                            delete message.envelopeId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.sendAt = value;
                        else
                            delete message.sendAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ScheduledEnvelopeCreated message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ScheduledEnvelopeCreated & fh.ScheduledEnvelopeCreated.$Shape} ScheduledEnvelopeCreated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ScheduledEnvelopeCreated.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ScheduledEnvelopeCreated message.
         * @function verify
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ScheduledEnvelopeCreated.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId"))
                if (!(message.envelopeId && typeof message.envelopeId.length === "number" || $util.isString(message.envelopeId)))
                    return "envelopeId: buffer expected";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.sendAt != null && $Object.hasOwnProperty.call(message, "sendAt"))
                if (!$util.isInteger(message.sendAt) && !(message.sendAt && $util.isInteger(message.sendAt.low) && $util.isInteger(message.sendAt.high)))
                    return "sendAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a ScheduledEnvelopeCreated message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ScheduledEnvelopeCreated} ScheduledEnvelopeCreated
         */
        ScheduledEnvelopeCreated.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ScheduledEnvelopeCreated)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ScheduledEnvelopeCreated: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ScheduledEnvelopeCreated();
            if (object.envelopeId != null)
                if (object.envelopeId.length)
                    if (typeof object.envelopeId === "string")
                        $util.base64.decode(object.envelopeId, message.envelopeId = $util.newBuffer($util.base64.length(object.envelopeId)), 0);
                    else if (object.envelopeId.length >= 0)
                        message.envelopeId = object.envelopeId;
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.sendAt != null)
                if (typeof object.sendAt === "object" ? object.sendAt.low || object.sendAt.high : $Number(object.sendAt) !== 0)
                    if ($util.Long)
                        message.sendAt = $util.Long.fromValue(object.sendAt, false);
                    else if (typeof object.sendAt === "string")
                        message.sendAt = $parseInt(object.sendAt, 10);
                    else if (typeof object.sendAt === "number")
                        message.sendAt = object.sendAt;
                    else if (typeof object.sendAt === "object")
                        message.sendAt = new $util.LongBits(object.sendAt.low >>> 0, object.sendAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a ScheduledEnvelopeCreated message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {fh.ScheduledEnvelopeCreated} message ScheduledEnvelopeCreated
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ScheduledEnvelopeCreated.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.envelopeId = "";
                else {
                    object.envelopeId = [];
                    if (options.bytes !== $Array)
                        object.envelopeId = $util.newBuffer(object.envelopeId);
                }
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.sendAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.sendAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId"))
                object.envelopeId = options.bytes === $String ? $util.base64.encode(message.envelopeId, 0, message.envelopeId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.envelopeId) : message.envelopeId;
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.sendAt != null && $Object.hasOwnProperty.call(message, "sendAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.sendAt = typeof message.sendAt === "number" ? $BigInt(message.sendAt) : $util.Long.fromBits(message.sendAt.low >>> 0, message.sendAt.high >>> 0, false).toBigInt();
                else if (typeof message.sendAt === "number")
                    object.sendAt = options.longs === $String ? $String(message.sendAt) : message.sendAt;
                else
                    object.sendAt = options.longs === $String ? $util.Long.prototype.toString.call(message.sendAt) : options.longs === $Number ? new $util.LongBits(message.sendAt.low >>> 0, message.sendAt.high >>> 0).toNumber() : message.sendAt;
            return object;
        };

        /**
         * Converts this ScheduledEnvelopeCreated to JSON.
         * @function toJSON
         * @memberof fh.ScheduledEnvelopeCreated
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ScheduledEnvelopeCreated.prototype.toJSON = function() {
            return ScheduledEnvelopeCreated.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ScheduledEnvelopeCreated
         * @function getTypeUrl
         * @memberof fh.ScheduledEnvelopeCreated
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ScheduledEnvelopeCreated.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ScheduledEnvelopeCreated";
        };

        return ScheduledEnvelopeCreated;
    })();

    fh.ScheduledEnvelopeCancelled = (function() {

        /**
         * Properties of a ScheduledEnvelopeCancelled.
         * @typedef {Object} fh.ScheduledEnvelopeCancelled.$Properties
         * @property {Uint8Array|null} [envelopeId] ScheduledEnvelopeCancelled envelopeId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a ScheduledEnvelopeCancelled.
         * @memberof fh
         * @interface IScheduledEnvelopeCancelled
         * @augments fh.ScheduledEnvelopeCancelled.$Properties
         * @deprecated Use fh.ScheduledEnvelopeCancelled.$Properties instead.
         */

        /**
         * Shape of a ScheduledEnvelopeCancelled.
         * @typedef {fh.ScheduledEnvelopeCancelled.$Properties} fh.ScheduledEnvelopeCancelled.$Shape
         */

        /**
         * Constructs a new ScheduledEnvelopeCancelled.
         * @memberof fh
         * @classdesc Represents a ScheduledEnvelopeCancelled.
         * @constructor
         * @param {fh.ScheduledEnvelopeCancelled.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const ScheduledEnvelopeCancelled = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * ScheduledEnvelopeCancelled envelopeId.
         * @member {Uint8Array} envelopeId
         * @memberof fh.ScheduledEnvelopeCancelled
         * @instance
         */
        ScheduledEnvelopeCancelled.prototype.envelopeId = $util.newBuffer([]);

        /**
         * Creates a new ScheduledEnvelopeCancelled instance using the specified properties.
         * @function create
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {fh.ScheduledEnvelopeCancelled.$Properties=} [properties] Properties to set
         * @returns {fh.ScheduledEnvelopeCancelled} ScheduledEnvelopeCancelled instance
         * @type {{
         *   (properties: fh.ScheduledEnvelopeCancelled.$Shape): fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape;
         *   (properties?: fh.ScheduledEnvelopeCancelled.$Properties): fh.ScheduledEnvelopeCancelled;
         * }}
         */
        ScheduledEnvelopeCancelled.create = function(properties) {
            return new ScheduledEnvelopeCancelled(properties);
        };

        /**
         * Encodes the specified ScheduledEnvelopeCancelled message. Does not implicitly {@link fh.ScheduledEnvelopeCancelled.verify|verify} messages.
         * @function encode
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {fh.ScheduledEnvelopeCancelled.$Properties} message ScheduledEnvelopeCancelled message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ScheduledEnvelopeCancelled.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId") && message.envelopeId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.envelopeId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified ScheduledEnvelopeCancelled message, length delimited. Does not implicitly {@link fh.ScheduledEnvelopeCancelled.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {fh.ScheduledEnvelopeCancelled.$Properties} message ScheduledEnvelopeCancelled message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        ScheduledEnvelopeCancelled.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a ScheduledEnvelopeCancelled message from the specified reader or buffer.
         * @function decode
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape} ScheduledEnvelopeCancelled
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ScheduledEnvelopeCancelled.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.ScheduledEnvelopeCancelled();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.envelopeId = value;
                        else
                            delete message.envelopeId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a ScheduledEnvelopeCancelled message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.ScheduledEnvelopeCancelled & fh.ScheduledEnvelopeCancelled.$Shape} ScheduledEnvelopeCancelled
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        ScheduledEnvelopeCancelled.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a ScheduledEnvelopeCancelled message.
         * @function verify
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        ScheduledEnvelopeCancelled.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId"))
                if (!(message.envelopeId && typeof message.envelopeId.length === "number" || $util.isString(message.envelopeId)))
                    return "envelopeId: buffer expected";
            return null;
        };

        /**
         * Creates a ScheduledEnvelopeCancelled message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.ScheduledEnvelopeCancelled} ScheduledEnvelopeCancelled
         */
        ScheduledEnvelopeCancelled.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.ScheduledEnvelopeCancelled)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.ScheduledEnvelopeCancelled: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.ScheduledEnvelopeCancelled();
            if (object.envelopeId != null)
                if (object.envelopeId.length)
                    if (typeof object.envelopeId === "string")
                        $util.base64.decode(object.envelopeId, message.envelopeId = $util.newBuffer($util.base64.length(object.envelopeId)), 0);
                    else if (object.envelopeId.length >= 0)
                        message.envelopeId = object.envelopeId;
            return message;
        };

        /**
         * Creates a plain object from a ScheduledEnvelopeCancelled message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {fh.ScheduledEnvelopeCancelled} message ScheduledEnvelopeCancelled
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        ScheduledEnvelopeCancelled.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if (options.bytes === $String)
                    object.envelopeId = "";
                else {
                    object.envelopeId = [];
                    if (options.bytes !== $Array)
                        object.envelopeId = $util.newBuffer(object.envelopeId);
                }
            if (message.envelopeId != null && $Object.hasOwnProperty.call(message, "envelopeId"))
                object.envelopeId = options.bytes === $String ? $util.base64.encode(message.envelopeId, 0, message.envelopeId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.envelopeId) : message.envelopeId;
            return object;
        };

        /**
         * Converts this ScheduledEnvelopeCancelled to JSON.
         * @function toJSON
         * @memberof fh.ScheduledEnvelopeCancelled
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        ScheduledEnvelopeCancelled.prototype.toJSON = function() {
            return ScheduledEnvelopeCancelled.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for ScheduledEnvelopeCancelled
         * @function getTypeUrl
         * @memberof fh.ScheduledEnvelopeCancelled
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        ScheduledEnvelopeCancelled.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.ScheduledEnvelopeCancelled";
        };

        return ScheduledEnvelopeCancelled;
    })();

    fh.FoldersUpdated = (function() {

        /**
         * Properties of a FoldersUpdated.
         * @typedef {Object} fh.FoldersUpdated.$Properties
         * @property {Uint8Array|null} [accountId] FoldersUpdated accountId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a FoldersUpdated.
         * @memberof fh
         * @interface IFoldersUpdated
         * @augments fh.FoldersUpdated.$Properties
         * @deprecated Use fh.FoldersUpdated.$Properties instead.
         */

        /**
         * Shape of a FoldersUpdated.
         * @typedef {fh.FoldersUpdated.$Properties} fh.FoldersUpdated.$Shape
         */

        /**
         * Constructs a new FoldersUpdated.
         * @memberof fh
         * @classdesc Represents a FoldersUpdated.
         * @constructor
         * @param {fh.FoldersUpdated.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const FoldersUpdated = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * FoldersUpdated accountId.
         * @member {Uint8Array} accountId
         * @memberof fh.FoldersUpdated
         * @instance
         */
        FoldersUpdated.prototype.accountId = $util.newBuffer([]);

        /**
         * Creates a new FoldersUpdated instance using the specified properties.
         * @function create
         * @memberof fh.FoldersUpdated
         * @static
         * @param {fh.FoldersUpdated.$Properties=} [properties] Properties to set
         * @returns {fh.FoldersUpdated} FoldersUpdated instance
         * @type {{
         *   (properties: fh.FoldersUpdated.$Shape): fh.FoldersUpdated & fh.FoldersUpdated.$Shape;
         *   (properties?: fh.FoldersUpdated.$Properties): fh.FoldersUpdated;
         * }}
         */
        FoldersUpdated.create = function(properties) {
            return new FoldersUpdated(properties);
        };

        /**
         * Encodes the specified FoldersUpdated message. Does not implicitly {@link fh.FoldersUpdated.verify|verify} messages.
         * @function encode
         * @memberof fh.FoldersUpdated
         * @static
         * @param {fh.FoldersUpdated.$Properties} message FoldersUpdated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FoldersUpdated.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId") && message.accountId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.accountId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified FoldersUpdated message, length delimited. Does not implicitly {@link fh.FoldersUpdated.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.FoldersUpdated
         * @static
         * @param {fh.FoldersUpdated.$Properties} message FoldersUpdated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        FoldersUpdated.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a FoldersUpdated message from the specified reader or buffer.
         * @function decode
         * @memberof fh.FoldersUpdated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.FoldersUpdated & fh.FoldersUpdated.$Shape} FoldersUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FoldersUpdated.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.FoldersUpdated();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.accountId = value;
                        else
                            delete message.accountId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a FoldersUpdated message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.FoldersUpdated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.FoldersUpdated & fh.FoldersUpdated.$Shape} FoldersUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        FoldersUpdated.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a FoldersUpdated message.
         * @function verify
         * @memberof fh.FoldersUpdated
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        FoldersUpdated.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                if (!(message.accountId && typeof message.accountId.length === "number" || $util.isString(message.accountId)))
                    return "accountId: buffer expected";
            return null;
        };

        /**
         * Creates a FoldersUpdated message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.FoldersUpdated
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.FoldersUpdated} FoldersUpdated
         */
        FoldersUpdated.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.FoldersUpdated)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.FoldersUpdated: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.FoldersUpdated();
            if (object.accountId != null)
                if (object.accountId.length)
                    if (typeof object.accountId === "string")
                        $util.base64.decode(object.accountId, message.accountId = $util.newBuffer($util.base64.length(object.accountId)), 0);
                    else if (object.accountId.length >= 0)
                        message.accountId = object.accountId;
            return message;
        };

        /**
         * Creates a plain object from a FoldersUpdated message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.FoldersUpdated
         * @static
         * @param {fh.FoldersUpdated} message FoldersUpdated
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        FoldersUpdated.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults)
                if (options.bytes === $String)
                    object.accountId = "";
                else {
                    object.accountId = [];
                    if (options.bytes !== $Array)
                        object.accountId = $util.newBuffer(object.accountId);
                }
            if (message.accountId != null && $Object.hasOwnProperty.call(message, "accountId"))
                object.accountId = options.bytes === $String ? $util.base64.encode(message.accountId, 0, message.accountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.accountId) : message.accountId;
            return object;
        };

        /**
         * Converts this FoldersUpdated to JSON.
         * @function toJSON
         * @memberof fh.FoldersUpdated
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        FoldersUpdated.prototype.toJSON = function() {
            return FoldersUpdated.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for FoldersUpdated
         * @function getTypeUrl
         * @memberof fh.FoldersUpdated
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        FoldersUpdated.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.FoldersUpdated";
        };

        return FoldersUpdated;
    })();

    /**
     * CallSignalKind enum.
     * @name fh.CallSignalKind
     * @enum {number}
     * @property {number} CALL_SIGNAL_UNSPECIFIED=0 CALL_SIGNAL_UNSPECIFIED value
     * @property {number} CALL_SIGNAL_OFFER=1 CALL_SIGNAL_OFFER value
     * @property {number} CALL_SIGNAL_ANSWER=2 CALL_SIGNAL_ANSWER value
     * @property {number} CALL_SIGNAL_ICE=3 CALL_SIGNAL_ICE value
     * @property {number} CALL_SIGNAL_HANGUP=4 CALL_SIGNAL_HANGUP value
     * @property {number} CALL_SIGNAL_REJECT=5 CALL_SIGNAL_REJECT value
     * @property {number} CALL_SIGNAL_UNAVAILABLE=6 CALL_SIGNAL_UNAVAILABLE value
     */
    fh.CallSignalKind = (function() {
        const valuesById = $Object.create(null), values = $Object.create(valuesById);
        values[valuesById[0] = "CALL_SIGNAL_UNSPECIFIED"] = 0;
        values[valuesById[1] = "CALL_SIGNAL_OFFER"] = 1;
        values[valuesById[2] = "CALL_SIGNAL_ANSWER"] = 2;
        values[valuesById[3] = "CALL_SIGNAL_ICE"] = 3;
        values[valuesById[4] = "CALL_SIGNAL_HANGUP"] = 4;
        values[valuesById[5] = "CALL_SIGNAL_REJECT"] = 5;
        values[valuesById[6] = "CALL_SIGNAL_UNAVAILABLE"] = 6;
        return values;
    })();

    fh.CallSignal = (function() {

        /**
         * Properties of a CallSignal.
         * @typedef {Object} fh.CallSignal.$Properties
         * @property {Uint8Array|null} [conversationId] CallSignal conversationId
         * @property {Uint8Array|null} [peerAccountId] CallSignal peerAccountId
         * @property {number|null} [peerDeviceNumber] CallSignal peerDeviceNumber
         * @property {fh.CallSignalKind|null} [kind] CallSignal kind
         * @property {Uint8Array|null} [payload] CallSignal payload
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a CallSignal.
         * @memberof fh
         * @interface ICallSignal
         * @augments fh.CallSignal.$Properties
         * @deprecated Use fh.CallSignal.$Properties instead.
         */

        /**
         * Shape of a CallSignal.
         * @typedef {fh.CallSignal.$Properties} fh.CallSignal.$Shape
         */

        /**
         * Constructs a new CallSignal.
         * @memberof fh
         * @classdesc Represents a CallSignal.
         * @constructor
         * @param {fh.CallSignal.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const CallSignal = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * CallSignal conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.CallSignal
         * @instance
         */
        CallSignal.prototype.conversationId = $util.newBuffer([]);

        /**
         * CallSignal peerAccountId.
         * @member {Uint8Array} peerAccountId
         * @memberof fh.CallSignal
         * @instance
         */
        CallSignal.prototype.peerAccountId = $util.newBuffer([]);

        /**
         * CallSignal peerDeviceNumber.
         * @member {number} peerDeviceNumber
         * @memberof fh.CallSignal
         * @instance
         */
        CallSignal.prototype.peerDeviceNumber = 0;

        /**
         * CallSignal kind.
         * @member {fh.CallSignalKind} kind
         * @memberof fh.CallSignal
         * @instance
         */
        CallSignal.prototype.kind = 0;

        /**
         * CallSignal payload.
         * @member {Uint8Array} payload
         * @memberof fh.CallSignal
         * @instance
         */
        CallSignal.prototype.payload = $util.newBuffer([]);

        /**
         * Creates a new CallSignal instance using the specified properties.
         * @function create
         * @memberof fh.CallSignal
         * @static
         * @param {fh.CallSignal.$Properties=} [properties] Properties to set
         * @returns {fh.CallSignal} CallSignal instance
         * @type {{
         *   (properties: fh.CallSignal.$Shape): fh.CallSignal & fh.CallSignal.$Shape;
         *   (properties?: fh.CallSignal.$Properties): fh.CallSignal;
         * }}
         */
        CallSignal.create = function(properties) {
            return new CallSignal(properties);
        };

        /**
         * Encodes the specified CallSignal message. Does not implicitly {@link fh.CallSignal.verify|verify} messages.
         * @function encode
         * @memberof fh.CallSignal
         * @static
         * @param {fh.CallSignal.$Properties} message CallSignal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CallSignal.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 1, wireType 2 =*/10).bytes(message.conversationId);
            if (message.peerAccountId != null && $Object.hasOwnProperty.call(message, "peerAccountId") && message.peerAccountId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.peerAccountId);
            if (message.peerDeviceNumber != null && $Object.hasOwnProperty.call(message, "peerDeviceNumber") && message.peerDeviceNumber !== 0)
                writer.uint32(/* id 3, wireType 0 =*/24).uint32(message.peerDeviceNumber);
            if (message.kind != null && $Object.hasOwnProperty.call(message, "kind") && message.kind !== 0)
                writer.uint32(/* id 4, wireType 0 =*/32).int32(message.kind);
            if (message.payload != null && $Object.hasOwnProperty.call(message, "payload") && message.payload.length)
                writer.uint32(/* id 5, wireType 2 =*/42).bytes(message.payload);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified CallSignal message, length delimited. Does not implicitly {@link fh.CallSignal.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.CallSignal
         * @static
         * @param {fh.CallSignal.$Properties} message CallSignal message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        CallSignal.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a CallSignal message from the specified reader or buffer.
         * @function decode
         * @memberof fh.CallSignal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.CallSignal & fh.CallSignal.$Shape} CallSignal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CallSignal.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.CallSignal();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.peerAccountId = value;
                        else
                            delete message.peerAccountId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.uint32())
                            message.peerDeviceNumber = value;
                        else
                            delete message.peerDeviceNumber;
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.int32())
                            message.kind = value;
                        else
                            delete message.kind;
                        continue;
                    }
                case 5: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.payload = value;
                        else
                            delete message.payload;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a CallSignal message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.CallSignal
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.CallSignal & fh.CallSignal.$Shape} CallSignal
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        CallSignal.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a CallSignal message.
         * @function verify
         * @memberof fh.CallSignal
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        CallSignal.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.peerAccountId != null && $Object.hasOwnProperty.call(message, "peerAccountId"))
                if (!(message.peerAccountId && typeof message.peerAccountId.length === "number" || $util.isString(message.peerAccountId)))
                    return "peerAccountId: buffer expected";
            if (message.peerDeviceNumber != null && $Object.hasOwnProperty.call(message, "peerDeviceNumber"))
                if (!$util.isInteger(message.peerDeviceNumber))
                    return "peerDeviceNumber: integer expected";
            if (message.kind != null && $Object.hasOwnProperty.call(message, "kind"))
                if (typeof message.kind !== "number" || (message.kind | 0) !== message.kind)
                    return "kind: enum value expected";
            if (message.payload != null && $Object.hasOwnProperty.call(message, "payload"))
                if (!(message.payload && typeof message.payload.length === "number" || $util.isString(message.payload)))
                    return "payload: buffer expected";
            return null;
        };

        /**
         * Creates a CallSignal message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.CallSignal
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.CallSignal} CallSignal
         */
        CallSignal.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.CallSignal)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.CallSignal: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.CallSignal();
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.peerAccountId != null)
                if (object.peerAccountId.length)
                    if (typeof object.peerAccountId === "string")
                        $util.base64.decode(object.peerAccountId, message.peerAccountId = $util.newBuffer($util.base64.length(object.peerAccountId)), 0);
                    else if (object.peerAccountId.length >= 0)
                        message.peerAccountId = object.peerAccountId;
            if (object.peerDeviceNumber != null)
                if ($Number(object.peerDeviceNumber) !== 0)
                    message.peerDeviceNumber = object.peerDeviceNumber >>> 0;
            if (object.kind !== 0 && (typeof object.kind !== "string" || $root.fh.CallSignalKind[object.kind] !== 0))
                switch (object.kind) {
                case "CALL_SIGNAL_UNSPECIFIED":
                case 0:
                    message.kind = 0;
                    break;
                case "CALL_SIGNAL_OFFER":
                case 1:
                    message.kind = 1;
                    break;
                case "CALL_SIGNAL_ANSWER":
                case 2:
                    message.kind = 2;
                    break;
                case "CALL_SIGNAL_ICE":
                case 3:
                    message.kind = 3;
                    break;
                case "CALL_SIGNAL_HANGUP":
                case 4:
                    message.kind = 4;
                    break;
                case "CALL_SIGNAL_REJECT":
                case 5:
                    message.kind = 5;
                    break;
                case "CALL_SIGNAL_UNAVAILABLE":
                case 6:
                    message.kind = 6;
                    break;
                default:
                    if (typeof object.kind === "number" && (object.kind | 0) === object.kind)
                        message.kind = object.kind;
                }
            if (object.payload != null)
                if (object.payload.length)
                    if (typeof object.payload === "string")
                        $util.base64.decode(object.payload, message.payload = $util.newBuffer($util.base64.length(object.payload)), 0);
                    else if (object.payload.length >= 0)
                        message.payload = object.payload;
            return message;
        };

        /**
         * Creates a plain object from a CallSignal message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.CallSignal
         * @static
         * @param {fh.CallSignal} message CallSignal
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        CallSignal.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if (options.bytes === $String)
                    object.peerAccountId = "";
                else {
                    object.peerAccountId = [];
                    if (options.bytes !== $Array)
                        object.peerAccountId = $util.newBuffer(object.peerAccountId);
                }
                object.peerDeviceNumber = 0;
                object.kind = options.enums === $String ? "CALL_SIGNAL_UNSPECIFIED" : 0;
                if (options.bytes === $String)
                    object.payload = "";
                else {
                    object.payload = [];
                    if (options.bytes !== $Array)
                        object.payload = $util.newBuffer(object.payload);
                }
            }
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.peerAccountId != null && $Object.hasOwnProperty.call(message, "peerAccountId"))
                object.peerAccountId = options.bytes === $String ? $util.base64.encode(message.peerAccountId, 0, message.peerAccountId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.peerAccountId) : message.peerAccountId;
            if (message.peerDeviceNumber != null && $Object.hasOwnProperty.call(message, "peerDeviceNumber"))
                object.peerDeviceNumber = message.peerDeviceNumber;
            if (message.kind != null && $Object.hasOwnProperty.call(message, "kind"))
                object.kind = options.enums === $String ? $root.fh.CallSignalKind[message.kind] === $undefined ? message.kind : $root.fh.CallSignalKind[message.kind] : message.kind;
            if (message.payload != null && $Object.hasOwnProperty.call(message, "payload"))
                object.payload = options.bytes === $String ? $util.base64.encode(message.payload, 0, message.payload.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.payload) : message.payload;
            return object;
        };

        /**
         * Converts this CallSignal to JSON.
         * @function toJSON
         * @memberof fh.CallSignal
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        CallSignal.prototype.toJSON = function() {
            return CallSignal.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for CallSignal
         * @function getTypeUrl
         * @memberof fh.CallSignal
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        CallSignal.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.CallSignal";
        };

        return CallSignal;
    })();

    fh.BotMessageEdited = (function() {

        /**
         * Properties of a BotMessageEdited.
         * @typedef {Object} fh.BotMessageEdited.$Properties
         * @property {string|null} [messageId] BotMessageEdited messageId
         * @property {string|null} [text] BotMessageEdited text
         * @property {string|null} [replyMarkup] BotMessageEdited replyMarkup
         * @property {number|Long|null} [editedAt] BotMessageEdited editedAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a BotMessageEdited.
         * @memberof fh
         * @interface IBotMessageEdited
         * @augments fh.BotMessageEdited.$Properties
         * @deprecated Use fh.BotMessageEdited.$Properties instead.
         */

        /**
         * Shape of a BotMessageEdited.
         * @typedef {fh.BotMessageEdited.$Properties} fh.BotMessageEdited.$Shape
         */

        /**
         * Constructs a new BotMessageEdited.
         * @memberof fh
         * @classdesc Represents a BotMessageEdited.
         * @constructor
         * @param {fh.BotMessageEdited.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const BotMessageEdited = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * BotMessageEdited messageId.
         * @member {string} messageId
         * @memberof fh.BotMessageEdited
         * @instance
         */
        BotMessageEdited.prototype.messageId = "";

        /**
         * BotMessageEdited text.
         * @member {string} text
         * @memberof fh.BotMessageEdited
         * @instance
         */
        BotMessageEdited.prototype.text = "";

        /**
         * BotMessageEdited replyMarkup.
         * @member {string|null|undefined} replyMarkup
         * @memberof fh.BotMessageEdited
         * @instance
         */
        BotMessageEdited.prototype.replyMarkup = null;

        /**
         * BotMessageEdited editedAt.
         * @member {number|Long} editedAt
         * @memberof fh.BotMessageEdited
         * @instance
         */
        BotMessageEdited.prototype.editedAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(BotMessageEdited.prototype, "_replyMarkup", {
            get: $util.oneOfGetter($oneOfFields = ["replyMarkup"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new BotMessageEdited instance using the specified properties.
         * @function create
         * @memberof fh.BotMessageEdited
         * @static
         * @param {fh.BotMessageEdited.$Properties=} [properties] Properties to set
         * @returns {fh.BotMessageEdited} BotMessageEdited instance
         * @type {{
         *   (properties: fh.BotMessageEdited.$Shape): fh.BotMessageEdited & fh.BotMessageEdited.$Shape;
         *   (properties?: fh.BotMessageEdited.$Properties): fh.BotMessageEdited;
         * }}
         */
        BotMessageEdited.create = function(properties) {
            return new BotMessageEdited(properties);
        };

        /**
         * Encodes the specified BotMessageEdited message. Does not implicitly {@link fh.BotMessageEdited.verify|verify} messages.
         * @function encode
         * @memberof fh.BotMessageEdited
         * @static
         * @param {fh.BotMessageEdited.$Properties} message BotMessageEdited message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotMessageEdited.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId") && message.messageId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.messageId);
            if (message.text != null && $Object.hasOwnProperty.call(message, "text") && message.text !== "")
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.text);
            if (message.replyMarkup != null && $Object.hasOwnProperty.call(message, "replyMarkup"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.replyMarkup);
            if (message.editedAt != null && $Object.hasOwnProperty.call(message, "editedAt") && (typeof message.editedAt === "object" ? message.editedAt.low || message.editedAt.high : message.editedAt !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.editedAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified BotMessageEdited message, length delimited. Does not implicitly {@link fh.BotMessageEdited.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.BotMessageEdited
         * @static
         * @param {fh.BotMessageEdited.$Properties} message BotMessageEdited message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotMessageEdited.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a BotMessageEdited message from the specified reader or buffer.
         * @function decode
         * @memberof fh.BotMessageEdited
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.BotMessageEdited & fh.BotMessageEdited.$Shape} BotMessageEdited
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotMessageEdited.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.BotMessageEdited();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.messageId = value;
                        else
                            delete message.messageId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.text = value;
                        else
                            delete message.text;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.replyMarkup = reader.stringVerify();
                        message._replyMarkup = "replyMarkup";
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.editedAt = value;
                        else
                            delete message.editedAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a BotMessageEdited message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.BotMessageEdited
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.BotMessageEdited & fh.BotMessageEdited.$Shape} BotMessageEdited
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotMessageEdited.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BotMessageEdited message.
         * @function verify
         * @memberof fh.BotMessageEdited
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BotMessageEdited.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                if (!$util.isString(message.messageId))
                    return "messageId: string expected";
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                if (!$util.isString(message.text))
                    return "text: string expected";
            if (message.replyMarkup != null && $Object.hasOwnProperty.call(message, "replyMarkup")) {
                properties._replyMarkup = 1;
                if (!$util.isString(message.replyMarkup))
                    return "replyMarkup: string expected";
            }
            if (message.editedAt != null && $Object.hasOwnProperty.call(message, "editedAt"))
                if (!$util.isInteger(message.editedAt) && !(message.editedAt && $util.isInteger(message.editedAt.low) && $util.isInteger(message.editedAt.high)))
                    return "editedAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a BotMessageEdited message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.BotMessageEdited
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.BotMessageEdited} BotMessageEdited
         */
        BotMessageEdited.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.BotMessageEdited)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.BotMessageEdited: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.BotMessageEdited();
            if (object.messageId != null)
                if (typeof object.messageId !== "string" || object.messageId.length)
                    message.messageId = $String(object.messageId);
            if (object.text != null)
                if (typeof object.text !== "string" || object.text.length)
                    message.text = $String(object.text);
            if (object.replyMarkup != null)
                message.replyMarkup = $String(object.replyMarkup);
            if (object.editedAt != null)
                if (typeof object.editedAt === "object" ? object.editedAt.low || object.editedAt.high : $Number(object.editedAt) !== 0)
                    if ($util.Long)
                        message.editedAt = $util.Long.fromValue(object.editedAt, false);
                    else if (typeof object.editedAt === "string")
                        message.editedAt = $parseInt(object.editedAt, 10);
                    else if (typeof object.editedAt === "number")
                        message.editedAt = object.editedAt;
                    else if (typeof object.editedAt === "object")
                        message.editedAt = new $util.LongBits(object.editedAt.low >>> 0, object.editedAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a BotMessageEdited message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.BotMessageEdited
         * @static
         * @param {fh.BotMessageEdited} message BotMessageEdited
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BotMessageEdited.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.messageId = "";
                object.text = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.editedAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.editedAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                object.messageId = message.messageId;
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                object.text = message.text;
            if (message.replyMarkup != null && $Object.hasOwnProperty.call(message, "replyMarkup"))
                object.replyMarkup = message.replyMarkup;
            if (message.editedAt != null && $Object.hasOwnProperty.call(message, "editedAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.editedAt = typeof message.editedAt === "number" ? $BigInt(message.editedAt) : $util.Long.fromBits(message.editedAt.low >>> 0, message.editedAt.high >>> 0, false).toBigInt();
                else if (typeof message.editedAt === "number")
                    object.editedAt = options.longs === $String ? $String(message.editedAt) : message.editedAt;
                else
                    object.editedAt = options.longs === $String ? $util.Long.prototype.toString.call(message.editedAt) : options.longs === $Number ? new $util.LongBits(message.editedAt.low >>> 0, message.editedAt.high >>> 0).toNumber() : message.editedAt;
            return object;
        };

        /**
         * Converts this BotMessageEdited to JSON.
         * @function toJSON
         * @memberof fh.BotMessageEdited
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BotMessageEdited.prototype.toJSON = function() {
            return BotMessageEdited.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for BotMessageEdited
         * @function getTypeUrl
         * @memberof fh.BotMessageEdited
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        BotMessageEdited.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.BotMessageEdited";
        };

        return BotMessageEdited;
    })();

    fh.BotMessageDeleted = (function() {

        /**
         * Properties of a BotMessageDeleted.
         * @typedef {Object} fh.BotMessageDeleted.$Properties
         * @property {string|null} [messageId] BotMessageDeleted messageId
         * @property {number|Long|null} [deletedAt] BotMessageDeleted deletedAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a BotMessageDeleted.
         * @memberof fh
         * @interface IBotMessageDeleted
         * @augments fh.BotMessageDeleted.$Properties
         * @deprecated Use fh.BotMessageDeleted.$Properties instead.
         */

        /**
         * Shape of a BotMessageDeleted.
         * @typedef {fh.BotMessageDeleted.$Properties} fh.BotMessageDeleted.$Shape
         */

        /**
         * Constructs a new BotMessageDeleted.
         * @memberof fh
         * @classdesc Represents a BotMessageDeleted.
         * @constructor
         * @param {fh.BotMessageDeleted.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const BotMessageDeleted = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * BotMessageDeleted messageId.
         * @member {string} messageId
         * @memberof fh.BotMessageDeleted
         * @instance
         */
        BotMessageDeleted.prototype.messageId = "";

        /**
         * BotMessageDeleted deletedAt.
         * @member {number|Long} deletedAt
         * @memberof fh.BotMessageDeleted
         * @instance
         */
        BotMessageDeleted.prototype.deletedAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new BotMessageDeleted instance using the specified properties.
         * @function create
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {fh.BotMessageDeleted.$Properties=} [properties] Properties to set
         * @returns {fh.BotMessageDeleted} BotMessageDeleted instance
         * @type {{
         *   (properties: fh.BotMessageDeleted.$Shape): fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape;
         *   (properties?: fh.BotMessageDeleted.$Properties): fh.BotMessageDeleted;
         * }}
         */
        BotMessageDeleted.create = function(properties) {
            return new BotMessageDeleted(properties);
        };

        /**
         * Encodes the specified BotMessageDeleted message. Does not implicitly {@link fh.BotMessageDeleted.verify|verify} messages.
         * @function encode
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {fh.BotMessageDeleted.$Properties} message BotMessageDeleted message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotMessageDeleted.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId") && message.messageId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.messageId);
            if (message.deletedAt != null && $Object.hasOwnProperty.call(message, "deletedAt") && (typeof message.deletedAt === "object" ? message.deletedAt.low || message.deletedAt.high : message.deletedAt !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.deletedAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified BotMessageDeleted message, length delimited. Does not implicitly {@link fh.BotMessageDeleted.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {fh.BotMessageDeleted.$Properties} message BotMessageDeleted message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotMessageDeleted.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a BotMessageDeleted message from the specified reader or buffer.
         * @function decode
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape} BotMessageDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotMessageDeleted.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.BotMessageDeleted();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.messageId = value;
                        else
                            delete message.messageId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.deletedAt = value;
                        else
                            delete message.deletedAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a BotMessageDeleted message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.BotMessageDeleted & fh.BotMessageDeleted.$Shape} BotMessageDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotMessageDeleted.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BotMessageDeleted message.
         * @function verify
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BotMessageDeleted.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                if (!$util.isString(message.messageId))
                    return "messageId: string expected";
            if (message.deletedAt != null && $Object.hasOwnProperty.call(message, "deletedAt"))
                if (!$util.isInteger(message.deletedAt) && !(message.deletedAt && $util.isInteger(message.deletedAt.low) && $util.isInteger(message.deletedAt.high)))
                    return "deletedAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a BotMessageDeleted message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.BotMessageDeleted} BotMessageDeleted
         */
        BotMessageDeleted.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.BotMessageDeleted)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.BotMessageDeleted: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.BotMessageDeleted();
            if (object.messageId != null)
                if (typeof object.messageId !== "string" || object.messageId.length)
                    message.messageId = $String(object.messageId);
            if (object.deletedAt != null)
                if (typeof object.deletedAt === "object" ? object.deletedAt.low || object.deletedAt.high : $Number(object.deletedAt) !== 0)
                    if ($util.Long)
                        message.deletedAt = $util.Long.fromValue(object.deletedAt, false);
                    else if (typeof object.deletedAt === "string")
                        message.deletedAt = $parseInt(object.deletedAt, 10);
                    else if (typeof object.deletedAt === "number")
                        message.deletedAt = object.deletedAt;
                    else if (typeof object.deletedAt === "object")
                        message.deletedAt = new $util.LongBits(object.deletedAt.low >>> 0, object.deletedAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a BotMessageDeleted message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {fh.BotMessageDeleted} message BotMessageDeleted
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BotMessageDeleted.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.messageId = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.deletedAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.deletedAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                object.messageId = message.messageId;
            if (message.deletedAt != null && $Object.hasOwnProperty.call(message, "deletedAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.deletedAt = typeof message.deletedAt === "number" ? $BigInt(message.deletedAt) : $util.Long.fromBits(message.deletedAt.low >>> 0, message.deletedAt.high >>> 0, false).toBigInt();
                else if (typeof message.deletedAt === "number")
                    object.deletedAt = options.longs === $String ? $String(message.deletedAt) : message.deletedAt;
                else
                    object.deletedAt = options.longs === $String ? $util.Long.prototype.toString.call(message.deletedAt) : options.longs === $Number ? new $util.LongBits(message.deletedAt.low >>> 0, message.deletedAt.high >>> 0).toNumber() : message.deletedAt;
            return object;
        };

        /**
         * Converts this BotMessageDeleted to JSON.
         * @function toJSON
         * @memberof fh.BotMessageDeleted
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BotMessageDeleted.prototype.toJSON = function() {
            return BotMessageDeleted.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for BotMessageDeleted
         * @function getTypeUrl
         * @memberof fh.BotMessageDeleted
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        BotMessageDeleted.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.BotMessageDeleted";
        };

        return BotMessageDeleted;
    })();

    fh.BotCallbackAnswered = (function() {

        /**
         * Properties of a BotCallbackAnswered.
         * @typedef {Object} fh.BotCallbackAnswered.$Properties
         * @property {string|null} [callbackQueryId] BotCallbackAnswered callbackQueryId
         * @property {string|null} [text] BotCallbackAnswered text
         * @property {string|null} [messageId] BotCallbackAnswered messageId
         * @property {boolean|null} [showAlert] BotCallbackAnswered showAlert
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a BotCallbackAnswered.
         * @memberof fh
         * @interface IBotCallbackAnswered
         * @augments fh.BotCallbackAnswered.$Properties
         * @deprecated Use fh.BotCallbackAnswered.$Properties instead.
         */

        /**
         * Shape of a BotCallbackAnswered.
         * @typedef {fh.BotCallbackAnswered.$Properties} fh.BotCallbackAnswered.$Shape
         */

        /**
         * Constructs a new BotCallbackAnswered.
         * @memberof fh
         * @classdesc Represents a BotCallbackAnswered.
         * @constructor
         * @param {fh.BotCallbackAnswered.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const BotCallbackAnswered = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * BotCallbackAnswered callbackQueryId.
         * @member {string} callbackQueryId
         * @memberof fh.BotCallbackAnswered
         * @instance
         */
        BotCallbackAnswered.prototype.callbackQueryId = "";

        /**
         * BotCallbackAnswered text.
         * @member {string|null|undefined} text
         * @memberof fh.BotCallbackAnswered
         * @instance
         */
        BotCallbackAnswered.prototype.text = null;

        /**
         * BotCallbackAnswered messageId.
         * @member {string|null|undefined} messageId
         * @memberof fh.BotCallbackAnswered
         * @instance
         */
        BotCallbackAnswered.prototype.messageId = null;

        /**
         * BotCallbackAnswered showAlert.
         * @member {boolean} showAlert
         * @memberof fh.BotCallbackAnswered
         * @instance
         */
        BotCallbackAnswered.prototype.showAlert = false;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(BotCallbackAnswered.prototype, "_text", {
            get: $util.oneOfGetter($oneOfFields = ["text"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(BotCallbackAnswered.prototype, "_messageId", {
            get: $util.oneOfGetter($oneOfFields = ["messageId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new BotCallbackAnswered instance using the specified properties.
         * @function create
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {fh.BotCallbackAnswered.$Properties=} [properties] Properties to set
         * @returns {fh.BotCallbackAnswered} BotCallbackAnswered instance
         * @type {{
         *   (properties: fh.BotCallbackAnswered.$Shape): fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape;
         *   (properties?: fh.BotCallbackAnswered.$Properties): fh.BotCallbackAnswered;
         * }}
         */
        BotCallbackAnswered.create = function(properties) {
            return new BotCallbackAnswered(properties);
        };

        /**
         * Encodes the specified BotCallbackAnswered message. Does not implicitly {@link fh.BotCallbackAnswered.verify|verify} messages.
         * @function encode
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {fh.BotCallbackAnswered.$Properties} message BotCallbackAnswered message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotCallbackAnswered.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.callbackQueryId != null && $Object.hasOwnProperty.call(message, "callbackQueryId") && message.callbackQueryId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.callbackQueryId);
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                writer.uint32(/* id 2, wireType 2 =*/18).string(message.text);
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.messageId);
            if (message.showAlert != null && $Object.hasOwnProperty.call(message, "showAlert") && message.showAlert !== false)
                writer.uint32(/* id 4, wireType 0 =*/32).bool(message.showAlert);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified BotCallbackAnswered message, length delimited. Does not implicitly {@link fh.BotCallbackAnswered.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {fh.BotCallbackAnswered.$Properties} message BotCallbackAnswered message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        BotCallbackAnswered.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a BotCallbackAnswered message from the specified reader or buffer.
         * @function decode
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape} BotCallbackAnswered
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotCallbackAnswered.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.BotCallbackAnswered();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.callbackQueryId = value;
                        else
                            delete message.callbackQueryId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        message.text = reader.stringVerify();
                        message._text = "text";
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.messageId = reader.stringVerify();
                        message._messageId = "messageId";
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (value = reader.bool())
                            message.showAlert = value;
                        else
                            delete message.showAlert;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a BotCallbackAnswered message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.BotCallbackAnswered & fh.BotCallbackAnswered.$Shape} BotCallbackAnswered
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        BotCallbackAnswered.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a BotCallbackAnswered message.
         * @function verify
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        BotCallbackAnswered.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.callbackQueryId != null && $Object.hasOwnProperty.call(message, "callbackQueryId"))
                if (!$util.isString(message.callbackQueryId))
                    return "callbackQueryId: string expected";
            if (message.text != null && $Object.hasOwnProperty.call(message, "text")) {
                properties._text = 1;
                if (!$util.isString(message.text))
                    return "text: string expected";
            }
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId")) {
                properties._messageId = 1;
                if (!$util.isString(message.messageId))
                    return "messageId: string expected";
            }
            if (message.showAlert != null && $Object.hasOwnProperty.call(message, "showAlert"))
                if (typeof message.showAlert !== "boolean")
                    return "showAlert: boolean expected";
            return null;
        };

        /**
         * Creates a BotCallbackAnswered message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.BotCallbackAnswered} BotCallbackAnswered
         */
        BotCallbackAnswered.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.BotCallbackAnswered)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.BotCallbackAnswered: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.BotCallbackAnswered();
            if (object.callbackQueryId != null)
                if (typeof object.callbackQueryId !== "string" || object.callbackQueryId.length)
                    message.callbackQueryId = $String(object.callbackQueryId);
            if (object.text != null)
                message.text = $String(object.text);
            if (object.messageId != null)
                message.messageId = $String(object.messageId);
            if (object.showAlert != null)
                if (object.showAlert)
                    message.showAlert = $Boolean(object.showAlert);
            return message;
        };

        /**
         * Creates a plain object from a BotCallbackAnswered message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {fh.BotCallbackAnswered} message BotCallbackAnswered
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        BotCallbackAnswered.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.callbackQueryId = "";
                object.showAlert = false;
            }
            if (message.callbackQueryId != null && $Object.hasOwnProperty.call(message, "callbackQueryId"))
                object.callbackQueryId = message.callbackQueryId;
            if (message.text != null && $Object.hasOwnProperty.call(message, "text"))
                object.text = message.text;
            if (message.messageId != null && $Object.hasOwnProperty.call(message, "messageId"))
                object.messageId = message.messageId;
            if (message.showAlert != null && $Object.hasOwnProperty.call(message, "showAlert"))
                object.showAlert = message.showAlert;
            return object;
        };

        /**
         * Converts this BotCallbackAnswered to JSON.
         * @function toJSON
         * @memberof fh.BotCallbackAnswered
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        BotCallbackAnswered.prototype.toJSON = function() {
            return BotCallbackAnswered.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for BotCallbackAnswered
         * @function getTypeUrl
         * @memberof fh.BotCallbackAnswered
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        BotCallbackAnswered.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.BotCallbackAnswered";
        };

        return BotCallbackAnswered;
    })();

    fh.PollUpdated = (function() {

        /**
         * Properties of a PollUpdated.
         * @typedef {Object} fh.PollUpdated.$Properties
         * @property {string|null} [pollId] PollUpdated pollId
         * @property {Uint8Array|null} [conversationId] PollUpdated conversationId
         * @property {Array.<fh.PollOptionCount.$Properties>|null} [counts] PollUpdated counts
         * @property {number|Long|null} [totalVoters] PollUpdated totalVoters
         * @property {number|Long|null} [closedAt] PollUpdated closedAt
         * @property {string|null} [correctOptionId] PollUpdated correctOptionId
         * @property {Array.<fh.PollExtraOption.$Properties>|null} [extraOptions] PollUpdated extraOptions
         * @property {Array.<string>|null} [deletedOptionIds] PollUpdated deletedOptionIds
         * @property {number|Long|null} [revision] PollUpdated revision
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PollUpdated.
         * @memberof fh
         * @interface IPollUpdated
         * @augments fh.PollUpdated.$Properties
         * @deprecated Use fh.PollUpdated.$Properties instead.
         */

        /**
         * Shape of a PollUpdated.
         * @typedef {fh.PollUpdated.$Properties} fh.PollUpdated.$Shape
         */

        /**
         * Constructs a new PollUpdated.
         * @memberof fh
         * @classdesc Represents a PollUpdated.
         * @constructor
         * @param {fh.PollUpdated.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PollUpdated = function (properties) {
            this.counts = [];
            this.extraOptions = [];
            this.deletedOptionIds = [];
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PollUpdated pollId.
         * @member {string} pollId
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.pollId = "";

        /**
         * PollUpdated conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.conversationId = $util.newBuffer([]);

        /**
         * PollUpdated counts.
         * @member {Array.<fh.PollOptionCount.$Properties>} counts
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.counts = $util.emptyArray;

        /**
         * PollUpdated totalVoters.
         * @member {number|Long} totalVoters
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.totalVoters = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * PollUpdated closedAt.
         * @member {number|Long|null|undefined} closedAt
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.closedAt = null;

        /**
         * PollUpdated correctOptionId.
         * @member {string|null|undefined} correctOptionId
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.correctOptionId = null;

        /**
         * PollUpdated extraOptions.
         * @member {Array.<fh.PollExtraOption.$Properties>} extraOptions
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.extraOptions = $util.emptyArray;

        /**
         * PollUpdated deletedOptionIds.
         * @member {Array.<string>} deletedOptionIds
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.deletedOptionIds = $util.emptyArray;

        /**
         * PollUpdated revision.
         * @member {number|Long} revision
         * @memberof fh.PollUpdated
         * @instance
         */
        PollUpdated.prototype.revision = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PollUpdated.prototype, "_closedAt", {
            get: $util.oneOfGetter($oneOfFields = ["closedAt"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PollUpdated.prototype, "_correctOptionId", {
            get: $util.oneOfGetter($oneOfFields = ["correctOptionId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new PollUpdated instance using the specified properties.
         * @function create
         * @memberof fh.PollUpdated
         * @static
         * @param {fh.PollUpdated.$Properties=} [properties] Properties to set
         * @returns {fh.PollUpdated} PollUpdated instance
         * @type {{
         *   (properties: fh.PollUpdated.$Shape): fh.PollUpdated & fh.PollUpdated.$Shape;
         *   (properties?: fh.PollUpdated.$Properties): fh.PollUpdated;
         * }}
         */
        PollUpdated.create = function(properties) {
            return new PollUpdated(properties);
        };

        /**
         * Encodes the specified PollUpdated message. Does not implicitly {@link fh.PollUpdated.verify|verify} messages.
         * @function encode
         * @memberof fh.PollUpdated
         * @static
         * @param {fh.PollUpdated.$Properties} message PollUpdated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollUpdated.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.pollId != null && $Object.hasOwnProperty.call(message, "pollId") && message.pollId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.pollId);
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.conversationId);
            if (message.counts != null && message.counts.length)
                for (let i = 0; i < message.counts.length; ++i)
                    $root.fh.PollOptionCount.encode(message.counts[i], writer.uint32(/* id 3, wireType 2 =*/26).fork(), _depth + 1).ldelim();
            if (message.totalVoters != null && $Object.hasOwnProperty.call(message, "totalVoters") && (typeof message.totalVoters === "object" ? message.totalVoters.low || message.totalVoters.high : message.totalVoters !== 0))
                writer.uint32(/* id 4, wireType 0 =*/32).int64(message.totalVoters);
            if (message.closedAt != null && $Object.hasOwnProperty.call(message, "closedAt"))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.closedAt);
            if (message.correctOptionId != null && $Object.hasOwnProperty.call(message, "correctOptionId"))
                writer.uint32(/* id 6, wireType 2 =*/50).string(message.correctOptionId);
            if (message.extraOptions != null && message.extraOptions.length)
                for (let i = 0; i < message.extraOptions.length; ++i)
                    $root.fh.PollExtraOption.encode(message.extraOptions[i], writer.uint32(/* id 7, wireType 2 =*/58).fork(), _depth + 1).ldelim();
            if (message.deletedOptionIds != null && message.deletedOptionIds.length)
                for (let i = 0; i < message.deletedOptionIds.length; ++i)
                    writer.uint32(/* id 8, wireType 2 =*/66).string(message.deletedOptionIds[i]);
            if (message.revision != null && $Object.hasOwnProperty.call(message, "revision") && (typeof message.revision === "object" ? message.revision.low || message.revision.high : message.revision !== 0))
                writer.uint32(/* id 9, wireType 0 =*/72).int64(message.revision);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PollUpdated message, length delimited. Does not implicitly {@link fh.PollUpdated.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.PollUpdated
         * @static
         * @param {fh.PollUpdated.$Properties} message PollUpdated message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollUpdated.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PollUpdated message from the specified reader or buffer.
         * @function decode
         * @memberof fh.PollUpdated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.PollUpdated & fh.PollUpdated.$Shape} PollUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollUpdated.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.PollUpdated();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.pollId = value;
                        else
                            delete message.pollId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        if (!(message.counts && message.counts.length))
                            message.counts = [];
                        message.counts.push($root.fh.PollOptionCount.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.totalVoters = value;
                        else
                            delete message.totalVoters;
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        message.closedAt = reader.int64();
                        message._closedAt = "closedAt";
                        continue;
                    }
                case 6: {
                        if (wireType !== 2)
                            break;
                        message.correctOptionId = reader.stringVerify();
                        message._correctOptionId = "correctOptionId";
                        continue;
                    }
                case 7: {
                        if (wireType !== 2)
                            break;
                        if (!(message.extraOptions && message.extraOptions.length))
                            message.extraOptions = [];
                        message.extraOptions.push($root.fh.PollExtraOption.decode(reader, reader.uint32(), $undefined, _depth + 1));
                        continue;
                    }
                case 8: {
                        if (wireType !== 2)
                            break;
                        if (!(message.deletedOptionIds && message.deletedOptionIds.length))
                            message.deletedOptionIds = [];
                        message.deletedOptionIds.push(reader.stringVerify());
                        continue;
                    }
                case 9: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.revision = value;
                        else
                            delete message.revision;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PollUpdated message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.PollUpdated
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.PollUpdated & fh.PollUpdated.$Shape} PollUpdated
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollUpdated.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PollUpdated message.
         * @function verify
         * @memberof fh.PollUpdated
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PollUpdated.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.pollId != null && $Object.hasOwnProperty.call(message, "pollId"))
                if (!$util.isString(message.pollId))
                    return "pollId: string expected";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            if (message.counts != null && $Object.hasOwnProperty.call(message, "counts")) {
                if (!$Array.isArray(message.counts))
                    return "counts: array expected";
                for (let i = 0; i < message.counts.length; ++i) {
                    let error = $root.fh.PollOptionCount.verify(message.counts[i], _depth + 1);
                    if (error)
                        return "counts." + error;
                }
            }
            if (message.totalVoters != null && $Object.hasOwnProperty.call(message, "totalVoters"))
                if (!$util.isInteger(message.totalVoters) && !(message.totalVoters && $util.isInteger(message.totalVoters.low) && $util.isInteger(message.totalVoters.high)))
                    return "totalVoters: integer|Long expected";
            if (message.closedAt != null && $Object.hasOwnProperty.call(message, "closedAt")) {
                properties._closedAt = 1;
                if (!$util.isInteger(message.closedAt) && !(message.closedAt && $util.isInteger(message.closedAt.low) && $util.isInteger(message.closedAt.high)))
                    return "closedAt: integer|Long expected";
            }
            if (message.correctOptionId != null && $Object.hasOwnProperty.call(message, "correctOptionId")) {
                properties._correctOptionId = 1;
                if (!$util.isString(message.correctOptionId))
                    return "correctOptionId: string expected";
            }
            if (message.extraOptions != null && $Object.hasOwnProperty.call(message, "extraOptions")) {
                if (!$Array.isArray(message.extraOptions))
                    return "extraOptions: array expected";
                for (let i = 0; i < message.extraOptions.length; ++i) {
                    let error = $root.fh.PollExtraOption.verify(message.extraOptions[i], _depth + 1);
                    if (error)
                        return "extraOptions." + error;
                }
            }
            if (message.deletedOptionIds != null && $Object.hasOwnProperty.call(message, "deletedOptionIds")) {
                if (!$Array.isArray(message.deletedOptionIds))
                    return "deletedOptionIds: array expected";
                for (let i = 0; i < message.deletedOptionIds.length; ++i)
                    if (!$util.isString(message.deletedOptionIds[i]))
                        return "deletedOptionIds: string[] expected";
            }
            if (message.revision != null && $Object.hasOwnProperty.call(message, "revision"))
                if (!$util.isInteger(message.revision) && !(message.revision && $util.isInteger(message.revision.low) && $util.isInteger(message.revision.high)))
                    return "revision: integer|Long expected";
            return null;
        };

        /**
         * Creates a PollUpdated message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.PollUpdated
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.PollUpdated} PollUpdated
         */
        PollUpdated.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.PollUpdated)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.PollUpdated: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.PollUpdated();
            if (object.pollId != null)
                if (typeof object.pollId !== "string" || object.pollId.length)
                    message.pollId = $String(object.pollId);
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            if (object.counts) {
                if (!$Array.isArray(object.counts))
                    throw $TypeError(".fh.PollUpdated.counts: array expected");
                message.counts = $Array(object.counts.length);
                for (let i = 0; i < object.counts.length; ++i) {
                    if (!$util.isObject(object.counts[i]))
                        throw $TypeError(".fh.PollUpdated.counts: object expected");
                    message.counts[i] = $root.fh.PollOptionCount.fromObject(object.counts[i], _depth + 1);
                }
            }
            if (object.totalVoters != null)
                if (typeof object.totalVoters === "object" ? object.totalVoters.low || object.totalVoters.high : $Number(object.totalVoters) !== 0)
                    if ($util.Long)
                        message.totalVoters = $util.Long.fromValue(object.totalVoters, false);
                    else if (typeof object.totalVoters === "string")
                        message.totalVoters = $parseInt(object.totalVoters, 10);
                    else if (typeof object.totalVoters === "number")
                        message.totalVoters = object.totalVoters;
                    else if (typeof object.totalVoters === "object")
                        message.totalVoters = new $util.LongBits(object.totalVoters.low >>> 0, object.totalVoters.high >>> 0).toNumber();
            if (object.closedAt != null)
                if ($util.Long)
                    message.closedAt = $util.Long.fromValue(object.closedAt, false);
                else if (typeof object.closedAt === "string")
                    message.closedAt = $parseInt(object.closedAt, 10);
                else if (typeof object.closedAt === "number")
                    message.closedAt = object.closedAt;
                else if (typeof object.closedAt === "object")
                    message.closedAt = new $util.LongBits(object.closedAt.low >>> 0, object.closedAt.high >>> 0).toNumber();
            if (object.correctOptionId != null)
                message.correctOptionId = $String(object.correctOptionId);
            if (object.extraOptions) {
                if (!$Array.isArray(object.extraOptions))
                    throw $TypeError(".fh.PollUpdated.extraOptions: array expected");
                message.extraOptions = $Array(object.extraOptions.length);
                for (let i = 0; i < object.extraOptions.length; ++i) {
                    if (!$util.isObject(object.extraOptions[i]))
                        throw $TypeError(".fh.PollUpdated.extraOptions: object expected");
                    message.extraOptions[i] = $root.fh.PollExtraOption.fromObject(object.extraOptions[i], _depth + 1);
                }
            }
            if (object.deletedOptionIds) {
                if (!$Array.isArray(object.deletedOptionIds))
                    throw $TypeError(".fh.PollUpdated.deletedOptionIds: array expected");
                message.deletedOptionIds = $Array(object.deletedOptionIds.length);
                for (let i = 0; i < object.deletedOptionIds.length; ++i)
                    message.deletedOptionIds[i] = $String(object.deletedOptionIds[i]);
            }
            if (object.revision != null)
                if (typeof object.revision === "object" ? object.revision.low || object.revision.high : $Number(object.revision) !== 0)
                    if ($util.Long)
                        message.revision = $util.Long.fromValue(object.revision, false);
                    else if (typeof object.revision === "string")
                        message.revision = $parseInt(object.revision, 10);
                    else if (typeof object.revision === "number")
                        message.revision = object.revision;
                    else if (typeof object.revision === "object")
                        message.revision = new $util.LongBits(object.revision.low >>> 0, object.revision.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PollUpdated message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.PollUpdated
         * @static
         * @param {fh.PollUpdated} message PollUpdated
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PollUpdated.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.arrays || options.defaults) {
                object.counts = [];
                object.extraOptions = [];
                object.deletedOptionIds = [];
            }
            if (options.defaults) {
                object.pollId = "";
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.totalVoters = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.totalVoters = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.revision = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.revision = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.pollId != null && $Object.hasOwnProperty.call(message, "pollId"))
                object.pollId = message.pollId;
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            if (message.counts && message.counts.length) {
                object.counts = $Array(message.counts.length);
                for (let j = 0; j < message.counts.length; ++j)
                    object.counts[j] = $root.fh.PollOptionCount.toObject(message.counts[j], options, _depth + 1);
            }
            if (message.totalVoters != null && $Object.hasOwnProperty.call(message, "totalVoters"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.totalVoters = typeof message.totalVoters === "number" ? $BigInt(message.totalVoters) : $util.Long.fromBits(message.totalVoters.low >>> 0, message.totalVoters.high >>> 0, false).toBigInt();
                else if (typeof message.totalVoters === "number")
                    object.totalVoters = options.longs === $String ? $String(message.totalVoters) : message.totalVoters;
                else
                    object.totalVoters = options.longs === $String ? $util.Long.prototype.toString.call(message.totalVoters) : options.longs === $Number ? new $util.LongBits(message.totalVoters.low >>> 0, message.totalVoters.high >>> 0).toNumber() : message.totalVoters;
            if (message.closedAt != null && $Object.hasOwnProperty.call(message, "closedAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.closedAt = typeof message.closedAt === "number" ? $BigInt(message.closedAt) : $util.Long.fromBits(message.closedAt.low >>> 0, message.closedAt.high >>> 0, false).toBigInt();
                else if (typeof message.closedAt === "number")
                    object.closedAt = options.longs === $String ? $String(message.closedAt) : message.closedAt;
                else
                    object.closedAt = options.longs === $String ? $util.Long.prototype.toString.call(message.closedAt) : options.longs === $Number ? new $util.LongBits(message.closedAt.low >>> 0, message.closedAt.high >>> 0).toNumber() : message.closedAt;
            if (message.correctOptionId != null && $Object.hasOwnProperty.call(message, "correctOptionId"))
                object.correctOptionId = message.correctOptionId;
            if (message.extraOptions && message.extraOptions.length) {
                object.extraOptions = $Array(message.extraOptions.length);
                for (let j = 0; j < message.extraOptions.length; ++j)
                    object.extraOptions[j] = $root.fh.PollExtraOption.toObject(message.extraOptions[j], options, _depth + 1);
            }
            if (message.deletedOptionIds && message.deletedOptionIds.length) {
                object.deletedOptionIds = $Array(message.deletedOptionIds.length);
                for (let j = 0; j < message.deletedOptionIds.length; ++j)
                    object.deletedOptionIds[j] = message.deletedOptionIds[j];
            }
            if (message.revision != null && $Object.hasOwnProperty.call(message, "revision"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.revision = typeof message.revision === "number" ? $BigInt(message.revision) : $util.Long.fromBits(message.revision.low >>> 0, message.revision.high >>> 0, false).toBigInt();
                else if (typeof message.revision === "number")
                    object.revision = options.longs === $String ? $String(message.revision) : message.revision;
                else
                    object.revision = options.longs === $String ? $util.Long.prototype.toString.call(message.revision) : options.longs === $Number ? new $util.LongBits(message.revision.low >>> 0, message.revision.high >>> 0).toNumber() : message.revision;
            return object;
        };

        /**
         * Converts this PollUpdated to JSON.
         * @function toJSON
         * @memberof fh.PollUpdated
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PollUpdated.prototype.toJSON = function() {
            return PollUpdated.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PollUpdated
         * @function getTypeUrl
         * @memberof fh.PollUpdated
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PollUpdated.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.PollUpdated";
        };

        return PollUpdated;
    })();

    fh.PollExtraOption = (function() {

        /**
         * Properties of a PollExtraOption.
         * @typedef {Object} fh.PollExtraOption.$Properties
         * @property {string|null} [optionId] PollExtraOption optionId
         * @property {Uint8Array|null} [encryptedMeta] PollExtraOption encryptedMeta
         * @property {string|null} [proposedByAccountId] PollExtraOption proposedByAccountId
         * @property {number|null} [proposedByDeviceNumber] PollExtraOption proposedByDeviceNumber
         * @property {number|Long|null} [createdAt] PollExtraOption createdAt
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PollExtraOption.
         * @memberof fh
         * @interface IPollExtraOption
         * @augments fh.PollExtraOption.$Properties
         * @deprecated Use fh.PollExtraOption.$Properties instead.
         */

        /**
         * Shape of a PollExtraOption.
         * @typedef {fh.PollExtraOption.$Properties} fh.PollExtraOption.$Shape
         */

        /**
         * Constructs a new PollExtraOption.
         * @memberof fh
         * @classdesc Represents a PollExtraOption.
         * @constructor
         * @param {fh.PollExtraOption.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PollExtraOption = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PollExtraOption optionId.
         * @member {string} optionId
         * @memberof fh.PollExtraOption
         * @instance
         */
        PollExtraOption.prototype.optionId = "";

        /**
         * PollExtraOption encryptedMeta.
         * @member {Uint8Array} encryptedMeta
         * @memberof fh.PollExtraOption
         * @instance
         */
        PollExtraOption.prototype.encryptedMeta = $util.newBuffer([]);

        /**
         * PollExtraOption proposedByAccountId.
         * @member {string|null|undefined} proposedByAccountId
         * @memberof fh.PollExtraOption
         * @instance
         */
        PollExtraOption.prototype.proposedByAccountId = null;

        /**
         * PollExtraOption proposedByDeviceNumber.
         * @member {number|null|undefined} proposedByDeviceNumber
         * @memberof fh.PollExtraOption
         * @instance
         */
        PollExtraOption.prototype.proposedByDeviceNumber = null;

        /**
         * PollExtraOption createdAt.
         * @member {number|Long} createdAt
         * @memberof fh.PollExtraOption
         * @instance
         */
        PollExtraOption.prototype.createdAt = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        // OneOf field names bound to virtual getters and setters
        let $oneOfFields;

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PollExtraOption.prototype, "_proposedByAccountId", {
            get: $util.oneOfGetter($oneOfFields = ["proposedByAccountId"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        // Virtual OneOf for proto3 optional field
        $Object.defineProperty(PollExtraOption.prototype, "_proposedByDeviceNumber", {
            get: $util.oneOfGetter($oneOfFields = ["proposedByDeviceNumber"]),
            set: $util.oneOfSetter($oneOfFields)
        });

        /**
         * Creates a new PollExtraOption instance using the specified properties.
         * @function create
         * @memberof fh.PollExtraOption
         * @static
         * @param {fh.PollExtraOption.$Properties=} [properties] Properties to set
         * @returns {fh.PollExtraOption} PollExtraOption instance
         * @type {{
         *   (properties: fh.PollExtraOption.$Shape): fh.PollExtraOption & fh.PollExtraOption.$Shape;
         *   (properties?: fh.PollExtraOption.$Properties): fh.PollExtraOption;
         * }}
         */
        PollExtraOption.create = function(properties) {
            return new PollExtraOption(properties);
        };

        /**
         * Encodes the specified PollExtraOption message. Does not implicitly {@link fh.PollExtraOption.verify|verify} messages.
         * @function encode
         * @memberof fh.PollExtraOption
         * @static
         * @param {fh.PollExtraOption.$Properties} message PollExtraOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollExtraOption.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.optionId != null && $Object.hasOwnProperty.call(message, "optionId") && message.optionId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.optionId);
            if (message.encryptedMeta != null && $Object.hasOwnProperty.call(message, "encryptedMeta") && message.encryptedMeta.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.encryptedMeta);
            if (message.proposedByAccountId != null && $Object.hasOwnProperty.call(message, "proposedByAccountId"))
                writer.uint32(/* id 3, wireType 2 =*/26).string(message.proposedByAccountId);
            if (message.proposedByDeviceNumber != null && $Object.hasOwnProperty.call(message, "proposedByDeviceNumber"))
                writer.uint32(/* id 4, wireType 0 =*/32).uint32(message.proposedByDeviceNumber);
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt") && (typeof message.createdAt === "object" ? message.createdAt.low || message.createdAt.high : message.createdAt !== 0))
                writer.uint32(/* id 5, wireType 0 =*/40).int64(message.createdAt);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PollExtraOption message, length delimited. Does not implicitly {@link fh.PollExtraOption.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.PollExtraOption
         * @static
         * @param {fh.PollExtraOption.$Properties} message PollExtraOption message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollExtraOption.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PollExtraOption message from the specified reader or buffer.
         * @function decode
         * @memberof fh.PollExtraOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.PollExtraOption & fh.PollExtraOption.$Shape} PollExtraOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollExtraOption.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.PollExtraOption();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.optionId = value;
                        else
                            delete message.optionId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.encryptedMeta = value;
                        else
                            delete message.encryptedMeta;
                        continue;
                    }
                case 3: {
                        if (wireType !== 2)
                            break;
                        message.proposedByAccountId = reader.stringVerify();
                        message._proposedByAccountId = "proposedByAccountId";
                        continue;
                    }
                case 4: {
                        if (wireType !== 0)
                            break;
                        message.proposedByDeviceNumber = reader.uint32();
                        message._proposedByDeviceNumber = "proposedByDeviceNumber";
                        continue;
                    }
                case 5: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.createdAt = value;
                        else
                            delete message.createdAt;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PollExtraOption message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.PollExtraOption
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.PollExtraOption & fh.PollExtraOption.$Shape} PollExtraOption
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollExtraOption.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PollExtraOption message.
         * @function verify
         * @memberof fh.PollExtraOption
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PollExtraOption.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            let properties = {};
            if (message.optionId != null && $Object.hasOwnProperty.call(message, "optionId"))
                if (!$util.isString(message.optionId))
                    return "optionId: string expected";
            if (message.encryptedMeta != null && $Object.hasOwnProperty.call(message, "encryptedMeta"))
                if (!(message.encryptedMeta && typeof message.encryptedMeta.length === "number" || $util.isString(message.encryptedMeta)))
                    return "encryptedMeta: buffer expected";
            if (message.proposedByAccountId != null && $Object.hasOwnProperty.call(message, "proposedByAccountId")) {
                properties._proposedByAccountId = 1;
                if (!$util.isString(message.proposedByAccountId))
                    return "proposedByAccountId: string expected";
            }
            if (message.proposedByDeviceNumber != null && $Object.hasOwnProperty.call(message, "proposedByDeviceNumber")) {
                properties._proposedByDeviceNumber = 1;
                if (!$util.isInteger(message.proposedByDeviceNumber))
                    return "proposedByDeviceNumber: integer expected";
            }
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (!$util.isInteger(message.createdAt) && !(message.createdAt && $util.isInteger(message.createdAt.low) && $util.isInteger(message.createdAt.high)))
                    return "createdAt: integer|Long expected";
            return null;
        };

        /**
         * Creates a PollExtraOption message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.PollExtraOption
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.PollExtraOption} PollExtraOption
         */
        PollExtraOption.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.PollExtraOption)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.PollExtraOption: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.PollExtraOption();
            if (object.optionId != null)
                if (typeof object.optionId !== "string" || object.optionId.length)
                    message.optionId = $String(object.optionId);
            if (object.encryptedMeta != null)
                if (object.encryptedMeta.length)
                    if (typeof object.encryptedMeta === "string")
                        $util.base64.decode(object.encryptedMeta, message.encryptedMeta = $util.newBuffer($util.base64.length(object.encryptedMeta)), 0);
                    else if (object.encryptedMeta.length >= 0)
                        message.encryptedMeta = object.encryptedMeta;
            if (object.proposedByAccountId != null)
                message.proposedByAccountId = $String(object.proposedByAccountId);
            if (object.proposedByDeviceNumber != null)
                message.proposedByDeviceNumber = object.proposedByDeviceNumber >>> 0;
            if (object.createdAt != null)
                if (typeof object.createdAt === "object" ? object.createdAt.low || object.createdAt.high : $Number(object.createdAt) !== 0)
                    if ($util.Long)
                        message.createdAt = $util.Long.fromValue(object.createdAt, false);
                    else if (typeof object.createdAt === "string")
                        message.createdAt = $parseInt(object.createdAt, 10);
                    else if (typeof object.createdAt === "number")
                        message.createdAt = object.createdAt;
                    else if (typeof object.createdAt === "object")
                        message.createdAt = new $util.LongBits(object.createdAt.low >>> 0, object.createdAt.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PollExtraOption message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.PollExtraOption
         * @static
         * @param {fh.PollExtraOption} message PollExtraOption
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PollExtraOption.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.optionId = "";
                if (options.bytes === $String)
                    object.encryptedMeta = "";
                else {
                    object.encryptedMeta = [];
                    if (options.bytes !== $Array)
                        object.encryptedMeta = $util.newBuffer(object.encryptedMeta);
                }
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.createdAt = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.createdAt = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.optionId != null && $Object.hasOwnProperty.call(message, "optionId"))
                object.optionId = message.optionId;
            if (message.encryptedMeta != null && $Object.hasOwnProperty.call(message, "encryptedMeta"))
                object.encryptedMeta = options.bytes === $String ? $util.base64.encode(message.encryptedMeta, 0, message.encryptedMeta.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.encryptedMeta) : message.encryptedMeta;
            if (message.proposedByAccountId != null && $Object.hasOwnProperty.call(message, "proposedByAccountId"))
                object.proposedByAccountId = message.proposedByAccountId;
            if (message.proposedByDeviceNumber != null && $Object.hasOwnProperty.call(message, "proposedByDeviceNumber"))
                object.proposedByDeviceNumber = message.proposedByDeviceNumber;
            if (message.createdAt != null && $Object.hasOwnProperty.call(message, "createdAt"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.createdAt = typeof message.createdAt === "number" ? $BigInt(message.createdAt) : $util.Long.fromBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0, false).toBigInt();
                else if (typeof message.createdAt === "number")
                    object.createdAt = options.longs === $String ? $String(message.createdAt) : message.createdAt;
                else
                    object.createdAt = options.longs === $String ? $util.Long.prototype.toString.call(message.createdAt) : options.longs === $Number ? new $util.LongBits(message.createdAt.low >>> 0, message.createdAt.high >>> 0).toNumber() : message.createdAt;
            return object;
        };

        /**
         * Converts this PollExtraOption to JSON.
         * @function toJSON
         * @memberof fh.PollExtraOption
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PollExtraOption.prototype.toJSON = function() {
            return PollExtraOption.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PollExtraOption
         * @function getTypeUrl
         * @memberof fh.PollExtraOption
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PollExtraOption.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.PollExtraOption";
        };

        return PollExtraOption;
    })();

    fh.PollOptionCount = (function() {

        /**
         * Properties of a PollOptionCount.
         * @typedef {Object} fh.PollOptionCount.$Properties
         * @property {string|null} [optionId] PollOptionCount optionId
         * @property {number|Long|null} [count] PollOptionCount count
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PollOptionCount.
         * @memberof fh
         * @interface IPollOptionCount
         * @augments fh.PollOptionCount.$Properties
         * @deprecated Use fh.PollOptionCount.$Properties instead.
         */

        /**
         * Shape of a PollOptionCount.
         * @typedef {fh.PollOptionCount.$Properties} fh.PollOptionCount.$Shape
         */

        /**
         * Constructs a new PollOptionCount.
         * @memberof fh
         * @classdesc Represents a PollOptionCount.
         * @constructor
         * @param {fh.PollOptionCount.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PollOptionCount = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PollOptionCount optionId.
         * @member {string} optionId
         * @memberof fh.PollOptionCount
         * @instance
         */
        PollOptionCount.prototype.optionId = "";

        /**
         * PollOptionCount count.
         * @member {number|Long} count
         * @memberof fh.PollOptionCount
         * @instance
         */
        PollOptionCount.prototype.count = $util.Long ? $util.Long.fromBits(0,0,false) : 0;

        /**
         * Creates a new PollOptionCount instance using the specified properties.
         * @function create
         * @memberof fh.PollOptionCount
         * @static
         * @param {fh.PollOptionCount.$Properties=} [properties] Properties to set
         * @returns {fh.PollOptionCount} PollOptionCount instance
         * @type {{
         *   (properties: fh.PollOptionCount.$Shape): fh.PollOptionCount & fh.PollOptionCount.$Shape;
         *   (properties?: fh.PollOptionCount.$Properties): fh.PollOptionCount;
         * }}
         */
        PollOptionCount.create = function(properties) {
            return new PollOptionCount(properties);
        };

        /**
         * Encodes the specified PollOptionCount message. Does not implicitly {@link fh.PollOptionCount.verify|verify} messages.
         * @function encode
         * @memberof fh.PollOptionCount
         * @static
         * @param {fh.PollOptionCount.$Properties} message PollOptionCount message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollOptionCount.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.optionId != null && $Object.hasOwnProperty.call(message, "optionId") && message.optionId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.optionId);
            if (message.count != null && $Object.hasOwnProperty.call(message, "count") && (typeof message.count === "object" ? message.count.low || message.count.high : message.count !== 0))
                writer.uint32(/* id 2, wireType 0 =*/16).int64(message.count);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PollOptionCount message, length delimited. Does not implicitly {@link fh.PollOptionCount.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.PollOptionCount
         * @static
         * @param {fh.PollOptionCount.$Properties} message PollOptionCount message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollOptionCount.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PollOptionCount message from the specified reader or buffer.
         * @function decode
         * @memberof fh.PollOptionCount
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.PollOptionCount & fh.PollOptionCount.$Shape} PollOptionCount
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollOptionCount.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.PollOptionCount();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.optionId = value;
                        else
                            delete message.optionId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 0)
                            break;
                        if (typeof (value = reader.int64()) === "object" ? value.low || value.high : value !== 0)
                            message.count = value;
                        else
                            delete message.count;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PollOptionCount message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.PollOptionCount
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.PollOptionCount & fh.PollOptionCount.$Shape} PollOptionCount
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollOptionCount.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PollOptionCount message.
         * @function verify
         * @memberof fh.PollOptionCount
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PollOptionCount.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.optionId != null && $Object.hasOwnProperty.call(message, "optionId"))
                if (!$util.isString(message.optionId))
                    return "optionId: string expected";
            if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
                if (!$util.isInteger(message.count) && !(message.count && $util.isInteger(message.count.low) && $util.isInteger(message.count.high)))
                    return "count: integer|Long expected";
            return null;
        };

        /**
         * Creates a PollOptionCount message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.PollOptionCount
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.PollOptionCount} PollOptionCount
         */
        PollOptionCount.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.PollOptionCount)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.PollOptionCount: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.PollOptionCount();
            if (object.optionId != null)
                if (typeof object.optionId !== "string" || object.optionId.length)
                    message.optionId = $String(object.optionId);
            if (object.count != null)
                if (typeof object.count === "object" ? object.count.low || object.count.high : $Number(object.count) !== 0)
                    if ($util.Long)
                        message.count = $util.Long.fromValue(object.count, false);
                    else if (typeof object.count === "string")
                        message.count = $parseInt(object.count, 10);
                    else if (typeof object.count === "number")
                        message.count = object.count;
                    else if (typeof object.count === "object")
                        message.count = new $util.LongBits(object.count.low >>> 0, object.count.high >>> 0).toNumber();
            return message;
        };

        /**
         * Creates a plain object from a PollOptionCount message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.PollOptionCount
         * @static
         * @param {fh.PollOptionCount} message PollOptionCount
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PollOptionCount.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.optionId = "";
                if ($util.Long) {
                    let long = new $util.Long(0, 0, false);
                    object.count = options.longs === $String ? long.toString() : options.longs === $Number ? long.toNumber() : typeof $BigInt !== "undefined" && options.longs === $BigInt ? long.toBigInt() : long;
                } else
                    object.count = options.longs === $String ? "0" : typeof $BigInt !== "undefined" && options.longs === $BigInt ? $BigInt("0") : 0;
            }
            if (message.optionId != null && $Object.hasOwnProperty.call(message, "optionId"))
                object.optionId = message.optionId;
            if (message.count != null && $Object.hasOwnProperty.call(message, "count"))
                if (typeof $BigInt !== "undefined" && options.longs === $BigInt)
                    object.count = typeof message.count === "number" ? $BigInt(message.count) : $util.Long.fromBits(message.count.low >>> 0, message.count.high >>> 0, false).toBigInt();
                else if (typeof message.count === "number")
                    object.count = options.longs === $String ? $String(message.count) : message.count;
                else
                    object.count = options.longs === $String ? $util.Long.prototype.toString.call(message.count) : options.longs === $Number ? new $util.LongBits(message.count.low >>> 0, message.count.high >>> 0).toNumber() : message.count;
            return object;
        };

        /**
         * Converts this PollOptionCount to JSON.
         * @function toJSON
         * @memberof fh.PollOptionCount
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PollOptionCount.prototype.toJSON = function() {
            return PollOptionCount.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PollOptionCount
         * @function getTypeUrl
         * @memberof fh.PollOptionCount
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PollOptionCount.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.PollOptionCount";
        };

        return PollOptionCount;
    })();

    fh.PollDeleted = (function() {

        /**
         * Properties of a PollDeleted.
         * @typedef {Object} fh.PollDeleted.$Properties
         * @property {string|null} [pollId] PollDeleted pollId
         * @property {Uint8Array|null} [conversationId] PollDeleted conversationId
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */

        /**
         * Properties of a PollDeleted.
         * @memberof fh
         * @interface IPollDeleted
         * @augments fh.PollDeleted.$Properties
         * @deprecated Use fh.PollDeleted.$Properties instead.
         */

        /**
         * Shape of a PollDeleted.
         * @typedef {fh.PollDeleted.$Properties} fh.PollDeleted.$Shape
         */

        /**
         * Constructs a new PollDeleted.
         * @memberof fh
         * @classdesc Represents a PollDeleted.
         * @constructor
         * @param {fh.PollDeleted.$Properties=} [properties] Properties to set
         * @property {Array.<Uint8Array>} [$unknowns] Unknown fields preserved while decoding when enabled
         */
        const PollDeleted = function (properties) {
            if (properties)
                for (let keys = $Object.keys(properties), i = 0; i < keys.length; ++i)
                    if (properties[keys[i]] != null && keys[i] !== "__proto__")
                        this[keys[i]] = properties[keys[i]];
        };

        /**
         * PollDeleted pollId.
         * @member {string} pollId
         * @memberof fh.PollDeleted
         * @instance
         */
        PollDeleted.prototype.pollId = "";

        /**
         * PollDeleted conversationId.
         * @member {Uint8Array} conversationId
         * @memberof fh.PollDeleted
         * @instance
         */
        PollDeleted.prototype.conversationId = $util.newBuffer([]);

        /**
         * Creates a new PollDeleted instance using the specified properties.
         * @function create
         * @memberof fh.PollDeleted
         * @static
         * @param {fh.PollDeleted.$Properties=} [properties] Properties to set
         * @returns {fh.PollDeleted} PollDeleted instance
         * @type {{
         *   (properties: fh.PollDeleted.$Shape): fh.PollDeleted & fh.PollDeleted.$Shape;
         *   (properties?: fh.PollDeleted.$Properties): fh.PollDeleted;
         * }}
         */
        PollDeleted.create = function(properties) {
            return new PollDeleted(properties);
        };

        /**
         * Encodes the specified PollDeleted message. Does not implicitly {@link fh.PollDeleted.verify|verify} messages.
         * @function encode
         * @memberof fh.PollDeleted
         * @static
         * @param {fh.PollDeleted.$Properties} message PollDeleted message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollDeleted.encode = function (message, writer, _depth) {
            if (!writer)
                writer = $Writer.create();
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            if (message.pollId != null && $Object.hasOwnProperty.call(message, "pollId") && message.pollId !== "")
                writer.uint32(/* id 1, wireType 2 =*/10).string(message.pollId);
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId") && message.conversationId.length)
                writer.uint32(/* id 2, wireType 2 =*/18).bytes(message.conversationId);
            if (message.$unknowns != null && $Object.hasOwnProperty.call(message, "$unknowns"))
                for (let i = 0; i < message.$unknowns.length; ++i)
                    writer.raw(message.$unknowns[i]);
            return writer;
        };

        /**
         * Encodes the specified PollDeleted message, length delimited. Does not implicitly {@link fh.PollDeleted.verify|verify} messages.
         * @function encodeDelimited
         * @memberof fh.PollDeleted
         * @static
         * @param {fh.PollDeleted.$Properties} message PollDeleted message or plain object to encode
         * @param {$protobuf.Writer} [writer] Writer to encode to
         * @returns {$protobuf.Writer} Writer
         */
        PollDeleted.encodeDelimited = function(message, writer) {
            return this.encode(message, (writer || $Writer.create()).fork()).ldelim();
        };

        /**
         * Decodes a PollDeleted message from the specified reader or buffer.
         * @function decode
         * @memberof fh.PollDeleted
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @param {number} [length] Message length if known beforehand
         * @returns {fh.PollDeleted & fh.PollDeleted.$Shape} PollDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollDeleted.decode = function (reader, length, _end, _depth, _target) {
            if (!(reader instanceof $Reader))
                reader = $Reader.create(reader);
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $Reader.recursionLimit)
                throw $Error("max depth exceeded");
            let end, message, value;
            if (length === $undefined)
                end = reader.len;
            else {
                end = reader.pos + length;
                if (end > reader.len)
                    throw $RangeError("index out of range");
                length = reader.len;
                reader.len = end;
            }
            message = _target || new $root.fh.PollDeleted();
            while (reader.pos < end) {
                let start = reader.pos;
                let tag = reader.tag();
                if (tag === _end) {
                    _end = $undefined;
                    break;
                }
                let wireType = tag & 7;
                switch (tag >>>= 3) {
                case 1: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.stringVerify()).length)
                            message.pollId = value;
                        else
                            delete message.pollId;
                        continue;
                    }
                case 2: {
                        if (wireType !== 2)
                            break;
                        if ((value = reader.bytes()).length)
                            message.conversationId = value;
                        else
                            delete message.conversationId;
                        continue;
                    }
                }
                reader.skipType(wireType, _depth, tag);
                if (!reader.discardUnknown) {
                    $util.makeProp(message, "$unknowns", false);
                    (message.$unknowns || (message.$unknowns = [])).push(reader.raw(start, reader.pos));
                }
            }
            if (length !== $undefined) {
                if (reader.pos !== end)
                    throw $RangeError("index out of range");
                reader.len = length;
            }
            if (_end !== $undefined)
                throw $Error("missing end group");
            return message;
        };

        /**
         * Decodes a PollDeleted message from the specified reader or buffer, length delimited.
         * @function decodeDelimited
         * @memberof fh.PollDeleted
         * @static
         * @param {$protobuf.Reader|Uint8Array} reader Reader or buffer to decode from
         * @returns {fh.PollDeleted & fh.PollDeleted.$Shape} PollDeleted
         * @throws {Error} If the payload is not a reader or valid buffer
         * @throws {$protobuf.util.ProtocolError} If required fields are missing
         */
        PollDeleted.decodeDelimited = function(reader) {
            if (!(reader instanceof $Reader))
                reader = new $Reader(reader);
            return this.decode(reader, reader.uint32());
        };

        /**
         * Verifies a PollDeleted message.
         * @function verify
         * @memberof fh.PollDeleted
         * @static
         * @param {Object.<string,*>} message Plain object to verify
         * @returns {string|null} `null` if valid, otherwise the reason why it is not
         */
        PollDeleted.verify = function (message, _depth) {
            if (typeof message !== "object" || message === null)
                return "object expected";
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                return "max depth exceeded";
            if (message.pollId != null && $Object.hasOwnProperty.call(message, "pollId"))
                if (!$util.isString(message.pollId))
                    return "pollId: string expected";
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                if (!(message.conversationId && typeof message.conversationId.length === "number" || $util.isString(message.conversationId)))
                    return "conversationId: buffer expected";
            return null;
        };

        /**
         * Creates a PollDeleted message from a plain object. Also converts values to their respective internal types.
         * @function fromObject
         * @memberof fh.PollDeleted
         * @static
         * @param {Object.<string,*>} object Plain object
         * @returns {fh.PollDeleted} PollDeleted
         */
        PollDeleted.fromObject = function (object, _depth) {
            if (object instanceof $root.fh.PollDeleted)
                return object;
            if (!$util.isObject(object))
                throw $TypeError(".fh.PollDeleted: object expected");
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let message = new $root.fh.PollDeleted();
            if (object.pollId != null)
                if (typeof object.pollId !== "string" || object.pollId.length)
                    message.pollId = $String(object.pollId);
            if (object.conversationId != null)
                if (object.conversationId.length)
                    if (typeof object.conversationId === "string")
                        $util.base64.decode(object.conversationId, message.conversationId = $util.newBuffer($util.base64.length(object.conversationId)), 0);
                    else if (object.conversationId.length >= 0)
                        message.conversationId = object.conversationId;
            return message;
        };

        /**
         * Creates a plain object from a PollDeleted message. Also converts values to other types if specified.
         * @function toObject
         * @memberof fh.PollDeleted
         * @static
         * @param {fh.PollDeleted} message PollDeleted
         * @param {$protobuf.IConversionOptions} [options] Conversion options
         * @returns {Object.<string,*>} Plain object
         */
        PollDeleted.toObject = function (message, options, _depth) {
            if (!options)
                options = {};
            if (_depth === $undefined)
                _depth = 0;
            if (_depth > $util.recursionLimit)
                throw $Error("max depth exceeded");
            let object = {};
            if (options.defaults) {
                object.pollId = "";
                if (options.bytes === $String)
                    object.conversationId = "";
                else {
                    object.conversationId = [];
                    if (options.bytes !== $Array)
                        object.conversationId = $util.newBuffer(object.conversationId);
                }
            }
            if (message.pollId != null && $Object.hasOwnProperty.call(message, "pollId"))
                object.pollId = message.pollId;
            if (message.conversationId != null && $Object.hasOwnProperty.call(message, "conversationId"))
                object.conversationId = options.bytes === $String ? $util.base64.encode(message.conversationId, 0, message.conversationId.length) : options.bytes === $Array ? $Array.prototype.slice.call(message.conversationId) : message.conversationId;
            return object;
        };

        /**
         * Converts this PollDeleted to JSON.
         * @function toJSON
         * @memberof fh.PollDeleted
         * @instance
         * @returns {Object.<string,*>} JSON object
         */
        PollDeleted.prototype.toJSON = function() {
            return PollDeleted.toObject(this, $protobuf.util.toJSONOptions);
        };

        /**
         * Gets the type url for PollDeleted
         * @function getTypeUrl
         * @memberof fh.PollDeleted
         * @static
         * @param {string} [prefix] Custom type url prefix, defaults to `"type.googleapis.com"`
         * @returns {string} The type url
         */
        PollDeleted.getTypeUrl = function(prefix) {
            if (prefix === $undefined)
                prefix = "type.googleapis.com";
            return prefix + "/fh.PollDeleted";
        };

        return PollDeleted;
    })();

    return fh;
})();

export {
  $root as default
};
