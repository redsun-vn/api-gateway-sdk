"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detachChild = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function detachChild(connection, id, childId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...detachChild.METADATA,
        template: detachChild.METADATA.path,
        path: detachChild.path(id, childId),
    });
}
exports.detachChild = detachChild;
(function (detachChild) {
    detachChild.METADATA = {
        method: "DELETE",
        path: "/shop/mkt-os/campaigns/:id/children/:childId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    detachChild.path = (id, childId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/children/${encodeURIComponent(childId?.toString() ?? "null")}`;
})(detachChild || (exports.detachChild = detachChild = {}));
//# sourceMappingURL=index.js.map