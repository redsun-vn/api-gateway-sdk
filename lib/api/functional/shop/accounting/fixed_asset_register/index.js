"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$export = exports.differences = exports.entries = exports.find = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function find(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...find.METADATA,
        template: find.METADATA.path,
        path: find.path(query),
    });
}
exports.find = find;
(function (find) {
    find.METADATA = {
        method: "GET",
        path: "/shop/accounting/fixed-asset-register",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    find.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/fixed-asset-register";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(find || (exports.find = find = {}));
async function entries(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...entries.METADATA,
        template: entries.METADATA.path,
        path: entries.path(query),
    });
}
exports.entries = entries;
(function (entries) {
    entries.METADATA = {
        method: "GET",
        path: "/shop/accounting/fixed-asset-register/entries",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    entries.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/fixed-asset-register/entries";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(entries || (exports.entries = entries = {}));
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
        path: "/shop/accounting/fixed-asset-register/differences",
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
        const location = "/shop/accounting/fixed-asset-register/differences";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(differences || (exports.differences = differences = {}));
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
        path: "/shop/accounting/fixed-asset-register/export",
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
        const location = "/shop/accounting/fixed-asset-register/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
//# sourceMappingURL=index.js.map