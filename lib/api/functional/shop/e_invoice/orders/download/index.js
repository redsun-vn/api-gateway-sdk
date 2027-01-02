"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadForStaff = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function downloadForStaff(connection, orderId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...downloadForStaff.METADATA,
        template: downloadForStaff.METADATA.path,
        path: downloadForStaff.path(orderId),
    });
}
exports.downloadForStaff = downloadForStaff;
(function (downloadForStaff) {
    downloadForStaff.METADATA = {
        method: "GET",
        path: "/shop/e-invoice/orders/:orderId/download",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    downloadForStaff.path = (orderId) => `/shop/e-invoice/orders/${encodeURIComponent(orderId?.toString() ?? "null")}/download`;
})(downloadForStaff || (exports.downloadForStaff = downloadForStaff = {}));
//# sourceMappingURL=index.js.map