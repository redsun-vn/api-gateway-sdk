"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.adjustOrderInvoice = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function adjustOrderInvoice(connection, orderId, invoiceId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...adjustOrderInvoice.METADATA,
        template: adjustOrderInvoice.METADATA.path,
        path: adjustOrderInvoice.path(orderId, invoiceId),
    }, body);
}
exports.adjustOrderInvoice = adjustOrderInvoice;
(function (adjustOrderInvoice) {
    adjustOrderInvoice.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/invoices/:invoiceId/adjust",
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
    adjustOrderInvoice.path = (orderId, invoiceId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/invoices/${encodeURIComponent(invoiceId?.toString() ?? "null")}/adjust`;
})(adjustOrderInvoice || (exports.adjustOrderInvoice = adjustOrderInvoice = {}));
//# sourceMappingURL=index.js.map