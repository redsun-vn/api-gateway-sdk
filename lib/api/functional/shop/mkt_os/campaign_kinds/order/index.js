"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reorder = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function reorder(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...reorder.METADATA,
        template: reorder.METADATA.path,
        path: reorder.path(),
    }, body);
}
exports.reorder = reorder;
(function (reorder) {
    reorder.METADATA = {
        method: "PUT",
        path: "/shop/mkt-os/campaign-kinds/order",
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
    reorder.path = () => "/shop/mkt-os/campaign-kinds/order";
})(reorder || (exports.reorder = reorder = {}));
//# sourceMappingURL=index.js.map