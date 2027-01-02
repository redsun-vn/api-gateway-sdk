"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printInvoice = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function printInvoice(connection, orderId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...printInvoice.METADATA,
        template: printInvoice.METADATA.path,
        path: printInvoice.path(orderId),
    });
}
exports.printInvoice = printInvoice;
(function (printInvoice) {
    printInvoice.METADATA = {
        method: "GET",
        path: "/shop/misa-invoice/:orderId/print",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    printInvoice.path = (orderId) => `/shop/misa-invoice/${encodeURIComponent(orderId?.toString() ?? "null")}/print`;
})(printInvoice || (exports.printInvoice = printInvoice = {}));
//# sourceMappingURL=index.js.map