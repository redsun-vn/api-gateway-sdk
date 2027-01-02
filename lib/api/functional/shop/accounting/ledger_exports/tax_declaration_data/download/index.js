"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadTax = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function downloadTax(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...downloadTax.METADATA,
        template: downloadTax.METADATA.path,
        path: downloadTax.path(id),
    });
}
exports.downloadTax = downloadTax;
(function (downloadTax) {
    downloadTax.METADATA = {
        method: "GET",
        path: "/shop/accounting/ledger-exports/tax-declaration-data/:id/download",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    downloadTax.path = (id) => `/shop/accounting/ledger-exports/tax-declaration-data/${encodeURIComponent(id?.toString() ?? "null")}/download`;
})(downloadTax || (exports.downloadTax = downloadTax = {}));
//# sourceMappingURL=index.js.map