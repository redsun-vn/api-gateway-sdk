"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findUsage = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findUsage(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findUsage.METADATA,
        template: findUsage.METADATA.path,
        path: findUsage.path(),
    });
}
exports.findUsage = findUsage;
(function (findUsage) {
    findUsage.METADATA = {
        method: "GET",
        path: "/shop/accounting/payment-terms/usage",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findUsage.path = () => "/shop/accounting/payment-terms/usage";
})(findUsage || (exports.findUsage = findUsage = {}));
//# sourceMappingURL=index.js.map