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
exports.$import = exports.template = exports.history = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.history = __importStar(require("./history"));
async function template(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...template.METADATA,
        template: template.METADATA.path,
        path: template.path(query),
    });
}
exports.template = template;
(function (template) {
    template.METADATA = {
        method: "GET",
        path: "/shop/accounting/currencies/rates/template",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    template.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/currencies/rates/template";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(template || (exports.template = template = {}));
async function $import(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...$import.METADATA,
        template: $import.METADATA.path,
        path: $import.path(query),
    });
}
exports.$import = $import;
(function ($import) {
    $import.METADATA = {
        method: "POST",
        path: "/shop/accounting/currencies/rates/import",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    $import.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/currencies/rates/import";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($import || (exports.$import = $import = {}));
//# sourceMappingURL=index.js.map