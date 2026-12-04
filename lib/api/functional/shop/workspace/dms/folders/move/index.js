"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moveFolder = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function moveFolder(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...moveFolder.METADATA,
        template: moveFolder.METADATA.path,
        path: moveFolder.path(id),
    }, body);
}
exports.moveFolder = moveFolder;
(function (moveFolder) {
    moveFolder.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/folders/:id/move",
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
    moveFolder.path = (id) => `/shop/workspace/dms/folders/${encodeURIComponent(id?.toString() ?? "null")}/move`;
})(moveFolder || (exports.moveFolder = moveFolder = {}));
//# sourceMappingURL=index.js.map