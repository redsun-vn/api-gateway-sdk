"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.bulkActive = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function bulkActive(connection, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...bulkActive.METADATA,
        template: bulkActive.METADATA.path,
        path: bulkActive.path(),
    }, data);
}
exports.bulkActive = bulkActive;
(function (bulkActive) {
    bulkActive.METADATA = {
        method: "POST",
        path: "/shop/point-partners/bulk-active",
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
    bulkActive.path = () => "/shop/point-partners/bulk-active";
})(bulkActive || (exports.bulkActive = bulkActive = {}));
//# sourceMappingURL=index.js.map