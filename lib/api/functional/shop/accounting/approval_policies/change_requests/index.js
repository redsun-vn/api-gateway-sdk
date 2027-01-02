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
exports.requestChange = exports.changes = exports.cancel = exports.reject = exports.approve = exports.batch = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.batch = __importStar(require("./batch"));
exports.approve = __importStar(require("./approve"));
exports.reject = __importStar(require("./reject"));
exports.cancel = __importStar(require("./cancel"));
async function changes(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...changes.METADATA,
        template: changes.METADATA.path,
        path: changes.path(query),
    });
}
exports.changes = changes;
(function (changes) {
    changes.METADATA = {
        method: "GET",
        path: "/shop/accounting/approval-policies/change-requests",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    changes.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/approval-policies/change-requests";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(changes || (exports.changes = changes = {}));
async function requestChange(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...requestChange.METADATA,
        template: requestChange.METADATA.path,
        path: requestChange.path(query),
    }, data);
}
exports.requestChange = requestChange;
(function (requestChange) {
    requestChange.METADATA = {
        method: "POST",
        path: "/shop/accounting/approval-policies/change-requests",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    requestChange.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/approval-policies/change-requests";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(requestChange || (exports.requestChange = requestChange = {}));
//# sourceMappingURL=index.js.map