"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unstar = exports.star = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function star(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...star.METADATA,
        template: star.METADATA.path,
        path: star.path(id),
    });
}
exports.star = star;
(function (star) {
    star.METADATA = {
        method: "PUT",
        path: "/shop/workspace/dms/documents/:id/star",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    star.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/star`;
})(star || (exports.star = star = {}));
async function unstar(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...unstar.METADATA,
        template: unstar.METADATA.path,
        path: unstar.path(id),
    });
}
exports.unstar = unstar;
(function (unstar) {
    unstar.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/documents/:id/star",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    unstar.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/star`;
})(unstar || (exports.unstar = unstar = {}));
//# sourceMappingURL=index.js.map