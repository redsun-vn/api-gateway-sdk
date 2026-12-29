"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.invoices = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function invoices(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...invoices.METADATA,
        template: invoices.METADATA.path,
        path: invoices.path(query),
    });
}
exports.invoices = invoices;
(function (invoices) {
    invoices.METADATA = {
        method: "GET",
        path: "/shop/accounting/inventory-reconciliation/goods-in-transit",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    invoices.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/inventory-reconciliation/goods-in-transit";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(invoices || (exports.invoices = invoices = {}));
//# sourceMappingURL=index.js.map