"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renewDownloadLink = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function renewDownloadLink(connection, orderId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...renewDownloadLink.METADATA,
        template: renewDownloadLink.METADATA.path,
        path: renewDownloadLink.path(orderId),
    });
}
exports.renewDownloadLink = renewDownloadLink;
(function (renewDownloadLink) {
    renewDownloadLink.METADATA = {
        method: "POST",
        path: "/shop/e-invoice/orders/:orderId/download-link/renew",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    renewDownloadLink.path = (orderId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/download-link/renew`;
})(renewDownloadLink || (exports.renewDownloadLink = renewDownloadLink = {}));
//# sourceMappingURL=index.js.map