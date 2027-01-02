"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.unmatch = exports.match = exports.update = exports.draft_transfers = exports.draft_vouchers = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.draft_vouchers = __importStar(require("./draft_vouchers"));
exports.draft_transfers = __importStar(require("./draft_transfers"));
async function update(connection, id, lineId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...update.METADATA,
        template: update.METADATA.path,
        path: update.path(id, lineId, query),
    }, data);
}
exports.update = update;
(function (update) {
    update.METADATA = {
        method: "PUT",
        path: "/shop/accounting/bank-statements/:id/lines/:lineId",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    update.path = (id, lineId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/bank-statements/${encodeURIComponent(id?.toString() ?? "null")}/lines/${encodeURIComponent(lineId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(update || (exports.update = update = {}));
async function match(connection, id, lineId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...match.METADATA,
        template: match.METADATA.path,
        path: match.path(id, lineId, query),
    }, data);
}
exports.match = match;
(function (match) {
    match.METADATA = {
        method: "PUT",
        path: "/shop/accounting/bank-statements/:id/lines/:lineId/match",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    match.path = (id, lineId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/bank-statements/${encodeURIComponent(id?.toString() ?? "null")}/lines/${encodeURIComponent(lineId?.toString() ?? "null")}/match`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(match || (exports.match = match = {}));
async function unmatch(connection, id, lineId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...unmatch.METADATA,
        template: unmatch.METADATA.path,
        path: unmatch.path(id, lineId, query),
    });
}
exports.unmatch = unmatch;
(function (unmatch) {
    unmatch.METADATA = {
        method: "PUT",
        path: "/shop/accounting/bank-statements/:id/lines/:lineId/unmatch",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    unmatch.path = (id, lineId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/bank-statements/${encodeURIComponent(id?.toString() ?? "null")}/lines/${encodeURIComponent(lineId?.toString() ?? "null")}/unmatch`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(unmatch || (exports.unmatch = unmatch = {}));
//# sourceMappingURL=index.js.map