"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.open = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function open(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...open.METADATA,
        template: open.METADATA.path,
        path: open.path(id),
    });
}
exports.open = open;
(function (open) {
    open.METADATA = {
        method: "GET",
        path: "/shop/accounting/ledger-book-exports/:id/file",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    open.path = (id) => `/shop/accounting/ledger-book-exports/${encodeURIComponent(id?.toString() ?? "null")}/file`;
})(open || (exports.open = open = {}));
//# sourceMappingURL=index.js.map