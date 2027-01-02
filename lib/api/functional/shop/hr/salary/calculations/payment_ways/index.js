"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findPaymentWays = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findPaymentWays(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findPaymentWays.METADATA,
        template: findPaymentWays.METADATA.path,
        path: findPaymentWays.path(id),
    });
}
exports.findPaymentWays = findPaymentWays;
(function (findPaymentWays) {
    findPaymentWays.METADATA = {
        method: "GET",
        path: "/shop/hr/salary/calculations/:id/payment-ways",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findPaymentWays.path = (id) => `/shop/hr/salary/calculations/${encodeURIComponent(id?.toString() ?? "null")}/payment-ways`;
})(findPaymentWays || (exports.findPaymentWays = findPaymentWays = {}));
//# sourceMappingURL=index.js.map