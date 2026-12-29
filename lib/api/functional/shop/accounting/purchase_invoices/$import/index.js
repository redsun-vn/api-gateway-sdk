"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$import = exports.support = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function support(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...support.METADATA,
        template: support.METADATA.path,
        path: support.path(query),
    });
}
exports.support = support;
(function (support) {
    support.METADATA = {
        method: "GET",
        path: "/shop/accounting/purchase-invoices/import/support",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    support.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/purchase-invoices/import/support";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(support || (exports.support = support = {}));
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
        path: "/shop/accounting/purchase-invoices/import",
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
        const location = "/shop/accounting/purchase-invoices/import";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($import || (exports.$import = $import = {}));
//# sourceMappingURL=index.js.map