"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.markOrderInvoiceSigned = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function markOrderInvoiceSigned(connection, orderId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...markOrderInvoiceSigned.METADATA,
        template: markOrderInvoiceSigned.METADATA.path,
        path: markOrderInvoiceSigned.path(orderId),
    }, body);
}
exports.markOrderInvoiceSigned = markOrderInvoiceSigned;
(function (markOrderInvoiceSigned) {
    markOrderInvoiceSigned.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/signed",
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
    markOrderInvoiceSigned.path = (orderId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/signed`;
})(markOrderInvoiceSigned || (exports.markOrderInvoiceSigned = markOrderInvoiceSigned = {}));
//# sourceMappingURL=index.js.map