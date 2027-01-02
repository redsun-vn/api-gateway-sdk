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
exports.actuals = exports.commitments = exports.$export = exports.usage = exports.document_check = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.document_check = __importStar(require("./document_check"));
async function usage(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...usage.METADATA,
        template: usage.METADATA.path,
        path: usage.path(query),
    });
}
exports.usage = usage;
(function (usage) {
    usage.METADATA = {
        method: "GET",
        path: "/shop/accounting/budget-vs-actual",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    usage.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-vs-actual";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(usage || (exports.usage = usage = {}));
async function $export(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...$export.METADATA,
        template: $export.METADATA.path,
        path: $export.path(query),
    });
}
exports.$export = $export;
(function ($export) {
    $export.METADATA = {
        method: "GET",
        path: "/shop/accounting/budget-vs-actual/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    $export.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-vs-actual/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
async function commitments(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...commitments.METADATA,
        template: commitments.METADATA.path,
        path: commitments.path(query),
    });
}
exports.commitments = commitments;
(function (commitments) {
    commitments.METADATA = {
        method: "GET",
        path: "/shop/accounting/budget-vs-actual/commitments",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    commitments.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-vs-actual/commitments";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(commitments || (exports.commitments = commitments = {}));
async function actuals(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...actuals.METADATA,
        template: actuals.METADATA.path,
        path: actuals.path(query),
    });
}
exports.actuals = actuals;
(function (actuals) {
    actuals.METADATA = {
        method: "GET",
        path: "/shop/accounting/budget-vs-actual/actuals",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    actuals.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-vs-actual/actuals";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(actuals || (exports.actuals = actuals = {}));
//# sourceMappingURL=index.js.map