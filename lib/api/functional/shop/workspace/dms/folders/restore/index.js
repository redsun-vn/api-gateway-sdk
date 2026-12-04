"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restoreFolder = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function restoreFolder(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...restoreFolder.METADATA,
        template: restoreFolder.METADATA.path,
        path: restoreFolder.path(id),
    });
}
exports.restoreFolder = restoreFolder;
(function (restoreFolder) {
    restoreFolder.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/folders/:id/restore",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    restoreFolder.path = (id) => `/shop/workspace/dms/folders/${encodeURIComponent(id?.toString() ?? "null")}/restore`;
})(restoreFolder || (exports.restoreFolder = restoreFolder = {}));
//# sourceMappingURL=index.js.map