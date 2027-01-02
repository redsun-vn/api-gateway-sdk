"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retryTax = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function retryTax(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...retryTax.METADATA,
        template: retryTax.METADATA.path,
        path: retryTax.path(id),
    });
}
exports.retryTax = retryTax;
(function (retryTax) {
    retryTax.METADATA = {
        method: "POST",
        path: "/shop/accounting/ledger-exports/tax-declaration-data/:id/retry",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    retryTax.path = (id) => `/shop/accounting/ledger-exports/tax-declaration-data/${encodeURIComponent(id?.toString() ?? "null")}/retry`;
})(retryTax || (exports.retryTax = retryTax = {}));
//# sourceMappingURL=index.js.map