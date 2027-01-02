"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifyOrderInvoice = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function verifyOrderInvoice(connection, orderId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...verifyOrderInvoice.METADATA,
        template: verifyOrderInvoice.METADATA.path,
        path: verifyOrderInvoice.path(orderId),
    }, body);
}
exports.verifyOrderInvoice = verifyOrderInvoice;
(function (verifyOrderInvoice) {
    verifyOrderInvoice.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/verify",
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
    verifyOrderInvoice.path = (orderId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/verify`;
})(verifyOrderInvoice || (exports.verifyOrderInvoice = verifyOrderInvoice = {}));
//# sourceMappingURL=index.js.map