"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.replaceOrderInvoice = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function replaceOrderInvoice(connection, orderId, invoiceId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...replaceOrderInvoice.METADATA,
        template: replaceOrderInvoice.METADATA.path,
        path: replaceOrderInvoice.path(orderId, invoiceId),
    }, body);
}
exports.replaceOrderInvoice = replaceOrderInvoice;
(function (replaceOrderInvoice) {
    replaceOrderInvoice.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/invoices/:invoiceId/replace",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    replaceOrderInvoice.path = (orderId, invoiceId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/invoices/${encodeURIComponent(invoiceId?.toString() ?? "null")}/replace`;
})(replaceOrderInvoice || (exports.replaceOrderInvoice = replaceOrderInvoice = {}));
//# sourceMappingURL=index.js.map