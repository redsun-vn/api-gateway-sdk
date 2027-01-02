"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lookUpOrderInvoice = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function lookUpOrderInvoice(connection, orderId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...lookUpOrderInvoice.METADATA,
        template: lookUpOrderInvoice.METADATA.path,
        path: lookUpOrderInvoice.path(orderId),
    });
}
exports.lookUpOrderInvoice = lookUpOrderInvoice;
(function (lookUpOrderInvoice) {
    lookUpOrderInvoice.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/lookup",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    lookUpOrderInvoice.path = (orderId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/lookup`;
})(lookUpOrderInvoice || (exports.lookUpOrderInvoice = lookUpOrderInvoice = {}));
//# sourceMappingURL=index.js.map