"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$export = exports.reconciliation = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function reconciliation(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...reconciliation.METADATA,
        template: reconciliation.METADATA.path,
        path: reconciliation.path(query),
    });
}
exports.reconciliation = reconciliation;
(function (reconciliation) {
    reconciliation.METADATA = {
        method: "GET",
        path: "/shop/accounting/payroll-postings/reconciliation",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    reconciliation.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/payroll-postings/reconciliation";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reconciliation || (exports.reconciliation = reconciliation = {}));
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
        path: "/shop/accounting/payroll-postings/reconciliation/export",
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
        const location = "/shop/accounting/payroll-postings/reconciliation/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
//# sourceMappingURL=index.js.map