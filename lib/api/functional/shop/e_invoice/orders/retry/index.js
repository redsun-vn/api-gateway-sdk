"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retryOrderInvoice = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function retryOrderInvoice(connection, orderId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...retryOrderInvoice.METADATA,
        template: retryOrderInvoice.METADATA.path,
        path: retryOrderInvoice.path(orderId),
    });
}
exports.retryOrderInvoice = retryOrderInvoice;
(function (retryOrderInvoice) {
    retryOrderInvoice.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/retry",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    retryOrderInvoice.path = (orderId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/retry`;
})(retryOrderInvoice || (exports.retryOrderInvoice = retryOrderInvoice = {}));
//# sourceMappingURL=index.js.map