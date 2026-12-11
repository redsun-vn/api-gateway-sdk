"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customerOverview = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function customerOverview(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...customerOverview.METADATA,
        template: customerOverview.METADATA.path,
        path: customerOverview.path(),
    });
}
exports.customerOverview = customerOverview;
(function (customerOverview) {
    customerOverview.METADATA = {
        method: "GET",
        path: "/shop/analytics/loyalty/customer-overview",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    customerOverview.path = () => "/shop/analytics/loyalty/customer-overview";
})(customerOverview || (exports.customerOverview = customerOverview = {}));
//# sourceMappingURL=index.js.map