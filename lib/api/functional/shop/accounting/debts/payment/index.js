"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recordPayment = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function recordPayment(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...recordPayment.METADATA,
        template: recordPayment.METADATA.path,
        path: recordPayment.path(id),
    }, data);
}
exports.recordPayment = recordPayment;
(function (recordPayment) {
    recordPayment.METADATA = {
        method: "PUT",
        path: "/shop/accounting/debts/:id/payment",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    recordPayment.path = (id) => `/shop/accounting/debts/${encodeURIComponent(id?.toString() ?? "null")}/payment`;
})(recordPayment || (exports.recordPayment = recordPayment = {}));
//# sourceMappingURL=index.js.map