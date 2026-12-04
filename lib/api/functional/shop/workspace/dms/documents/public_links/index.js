"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createLink = exports.listLinks = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function listLinks(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listLinks.METADATA,
        template: listLinks.METADATA.path,
        path: listLinks.path(id),
    });
}
exports.listLinks = listLinks;
(function (listLinks) {
    listLinks.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id/public-links",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listLinks.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/public-links`;
})(listLinks || (exports.listLinks = listLinks = {}));
async function createLink(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createLink.METADATA,
        template: createLink.METADATA.path,
        path: createLink.path(id),
    }, body);
}
exports.createLink = createLink;
(function (createLink) {
    createLink.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/public-links",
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
    createLink.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/public-links`;
})(createLink || (exports.createLink = createLink = {}));
//# sourceMappingURL=index.js.map