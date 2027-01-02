"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.takeBack = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function takeBack(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...takeBack.METADATA,
        template: takeBack.METADATA.path,
        path: takeBack.path(id),
    }, data);
}
exports.takeBack = takeBack;
(function (takeBack) {
    takeBack.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/return",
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
    takeBack.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/return`;
})(takeBack || (exports.takeBack = takeBack = {}));
//# sourceMappingURL=index.js.map