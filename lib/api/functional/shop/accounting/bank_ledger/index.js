"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.differences = exports.print = exports.$export = exports.find = void 0;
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
        path: "/shop/accounting/bank-ledger",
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
        const location = "/shop/accounting/bank-ledger";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(find || (exports.find = find = {}));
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
        path: "/shop/accounting/bank-ledger/export",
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
        const location = "/shop/accounting/bank-ledger/export";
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
        path: "/shop/accounting/bank-ledger/print",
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
        const location = "/shop/accounting/bank-ledger/print";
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
        path: "/shop/accounting/bank-ledger/differences",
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
        const location = "/shop/accounting/bank-ledger/differences";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(differences || (exports.differences = differences = {}));
//# sourceMappingURL=index.js.map