"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.receive = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function receive(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...receive.METADATA,
        template: receive.METADATA.path,
        path: receive.path(id),
    }, data);
}
exports.receive = receive;
(function (receive) {
    receive.METADATA = {
        method: "PUT",
        path: "/shop/inventory/goods-receipts/:id/post",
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
    receive.path = (id) => `/shop/inventory/goods-receipts/${encodeURIComponent(id?.toString() ?? "null")}/post`;
})(receive || (exports.receive = receive = {}));
//# sourceMappingURL=index.js.map