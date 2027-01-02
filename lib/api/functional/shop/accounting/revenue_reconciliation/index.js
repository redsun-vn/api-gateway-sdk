"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$export = exports.reconcile = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function reconcile(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...reconcile.METADATA,
        template: reconcile.METADATA.path,
        path: reconcile.path(query),
    });
}
exports.reconcile = reconcile;
(function (reconcile) {
    reconcile.METADATA = {
        method: "GET",
        path: "/shop/accounting/revenue-reconciliation",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    reconcile.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/revenue-reconciliation";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reconcile || (exports.reconcile = reconcile = {}));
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
        path: "/shop/accounting/revenue-reconciliation/export",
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
        const location = "/shop/accounting/revenue-reconciliation/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
//# sourceMappingURL=index.js.map