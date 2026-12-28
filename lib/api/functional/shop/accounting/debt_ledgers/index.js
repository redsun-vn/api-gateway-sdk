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
exports.differences = exports.print = exports.$export = exports.partner = exports.summary = exports.confirmation_letters = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.confirmation_letters = __importStar(require("./confirmation_letters"));
async function summary(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...summary.METADATA,
        template: summary.METADATA.path,
        path: summary.path(query),
    });
}
exports.summary = summary;
(function (summary) {
    summary.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-ledgers",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    summary.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-ledgers";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(summary || (exports.summary = summary = {}));
async function partner(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...partner.METADATA,
        template: partner.METADATA.path,
        path: partner.path(query),
    });
}
exports.partner = partner;
(function (partner) {
    partner.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-ledgers/partner",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    partner.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-ledgers/partner";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(partner || (exports.partner = partner = {}));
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
        path: "/shop/accounting/debt-ledgers/export",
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
        const location = "/shop/accounting/debt-ledgers/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
async function print(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...print.METADATA,
        template: print.METADATA.path,
        path: print.path(query),
    });
}
exports.print = print;
(function (print) {
    print.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-ledgers/print",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    print.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-ledgers/print";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(print || (exports.print = print = {}));
async function differences(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...differences.METADATA,
        template: differences.METADATA.path,
        path: differences.path(query),
    });
}
exports.differences = differences;
(function (differences) {
    differences.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-ledgers/differences",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    differences.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-ledgers/differences";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(differences || (exports.differences = differences = {}));
//# sourceMappingURL=index.js.map