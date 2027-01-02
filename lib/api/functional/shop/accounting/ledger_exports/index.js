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
exports.retry = exports.create = exports.findAll = exports.download = exports.downloads = exports.tax_declaration_data = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.tax_declaration_data = __importStar(require("./tax_declaration_data"));
exports.downloads = __importStar(require("./downloads"));
async function download(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...download.METADATA,
        template: download.METADATA.path,
        path: download.path(id),
    });
}
exports.download = download;
(function (download) {
    download.METADATA = {
        method: "GET",
        path: "/shop/accounting/ledger-exports/:id/download",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    download.path = (id) => `/shop/accounting/ledger-exports/${encodeURIComponent(id?.toString() ?? "null")}/download`;
})(download || (exports.download = download = {}));
async function findAll(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findAll.METADATA,
        template: findAll.METADATA.path,
        path: findAll.path(query),
    });
}
exports.findAll = findAll;
(function (findAll) {
    findAll.METADATA = {
        method: "GET",
        path: "/shop/accounting/ledger-exports",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findAll.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/ledger-exports";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findAll || (exports.findAll = findAll = {}));
async function create(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...create.METADATA,
        template: create.METADATA.path,
        path: create.path(query),
    }, data);
}
exports.create = create;
(function (create) {
    create.METADATA = {
        method: "POST",
        path: "/shop/accounting/ledger-exports",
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
    create.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/ledger-exports";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(create || (exports.create = create = {}));
async function retry(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...retry.METADATA,
        template: retry.METADATA.path,
        path: retry.path(id),
    });
}
exports.retry = retry;
(function (retry) {
    retry.METADATA = {
        method: "POST",
        path: "/shop/accounting/ledger-exports/:id/retry",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    retry.path = (id) => `/shop/accounting/ledger-exports/${encodeURIComponent(id?.toString() ?? "null")}/retry`;
})(retry || (exports.retry = retry = {}));
//# sourceMappingURL=index.js.map