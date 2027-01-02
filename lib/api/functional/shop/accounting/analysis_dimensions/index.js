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
exports.save = exports.history = exports.options = exports.overview = exports.rebuild_balances = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.rebuild_balances = __importStar(require("./rebuild_balances"));
async function overview(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...overview.METADATA,
        template: overview.METADATA.path,
        path: overview.path(query),
    });
}
exports.overview = overview;
(function (overview) {
    overview.METADATA = {
        method: "GET",
        path: "/shop/accounting/analysis-dimensions",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    overview.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/analysis-dimensions";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(overview || (exports.overview = overview = {}));
async function options(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...options.METADATA,
        template: options.METADATA.path,
        path: options.path(query),
    });
}
exports.options = options;
(function (options) {
    options.METADATA = {
        method: "GET",
        path: "/shop/accounting/analysis-dimensions/options",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    options.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/analysis-dimensions/options";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(options || (exports.options = options = {}));
async function history(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...history.METADATA,
        template: history.METADATA.path,
        path: history.path(query),
    });
}
exports.history = history;
(function (history) {
    history.METADATA = {
        method: "GET",
        path: "/shop/accounting/analysis-dimensions/history",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    history.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/analysis-dimensions/history";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(history || (exports.history = history = {}));
async function save(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...save.METADATA,
        template: save.METADATA.path,
        path: save.path(query),
    }, data);
}
exports.save = save;
(function (save) {
    save.METADATA = {
        method: "PUT",
        path: "/shop/accounting/analysis-dimensions",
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
    save.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/analysis-dimensions";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(save || (exports.save = save = {}));
//# sourceMappingURL=index.js.map