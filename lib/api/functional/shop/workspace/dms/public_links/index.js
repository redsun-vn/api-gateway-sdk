"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.revokeLink = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function revokeLink(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...revokeLink.METADATA,
        template: revokeLink.METADATA.path,
        path: revokeLink.path(id),
    });
}
exports.revokeLink = revokeLink;
(function (revokeLink) {
    revokeLink.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/public-links/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    revokeLink.path = (id) => `/shop/workspace/dms/public-links/${encodeURIComponent(id?.toString() ?? "null")}`;
})(revokeLink || (exports.revokeLink = revokeLink = {}));
//# sourceMappingURL=index.js.map