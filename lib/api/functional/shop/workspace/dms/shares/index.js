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
exports.removeShare = exports.setShare = exports.listShares = exports.rebuild_status = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.rebuild_status = __importStar(require("./rebuild_status"));
async function listShares(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listShares.METADATA,
        template: listShares.METADATA.path,
        path: listShares.path(query),
    });
}
exports.listShares = listShares;
(function (listShares) {
    listShares.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/shares",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listShares.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/shares";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(listShares || (exports.listShares = listShares = {}));
async function setShare(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...setShare.METADATA,
        template: setShare.METADATA.path,
        path: setShare.path(),
    }, body);
}
exports.setShare = setShare;
(function (setShare) {
    setShare.METADATA = {
        method: "PUT",
        path: "/shop/workspace/dms/shares",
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
    setShare.path = () => "/shop/workspace/dms/shares";
})(setShare || (exports.setShare = setShare = {}));
async function removeShare(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...removeShare.METADATA,
        template: removeShare.METADATA.path,
        path: removeShare.path(query),
    });
}
exports.removeShare = removeShare;
(function (removeShare) {
    removeShare.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/shares",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    removeShare.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/shares";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(removeShare || (exports.removeShare = removeShare = {}));
//# sourceMappingURL=index.js.map