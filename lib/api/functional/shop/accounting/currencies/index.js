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
exports.save = exports.options = exports.settings = exports.rates = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.rates = __importStar(require("./rates"));
async function settings(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...settings.METADATA,
        template: settings.METADATA.path,
        path: settings.path(query),
    });
}
exports.settings = settings;
(function (settings) {
    settings.METADATA = {
        method: "GET",
        path: "/shop/accounting/currencies",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    settings.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/currencies";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(settings || (exports.settings = settings = {}));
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
        path: "/shop/accounting/currencies/options",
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
        const location = "/shop/accounting/currencies/options";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(options || (exports.options = options = {}));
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
        path: "/shop/accounting/currencies",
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
        const location = "/shop/accounting/currencies";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(save || (exports.save = save = {}));
//# sourceMappingURL=index.js.map