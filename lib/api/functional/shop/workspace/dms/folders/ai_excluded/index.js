"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setFolderAiExcluded = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function setFolderAiExcluded(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...setFolderAiExcluded.METADATA,
        template: setFolderAiExcluded.METADATA.path,
        path: setFolderAiExcluded.path(id),
    }, body);
}
exports.setFolderAiExcluded = setFolderAiExcluded;
(function (setFolderAiExcluded) {
    setFolderAiExcluded.METADATA = {
        method: "PUT",
        path: "/shop/workspace/dms/folders/:id/ai-excluded",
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
    setFolderAiExcluded.path = (id) => `/shop/workspace/dms/folders/${encodeURIComponent(id?.toString() ?? "null")}/ai-excluded`;
})(setFolderAiExcluded || (exports.setFolderAiExcluded = setFolderAiExcluded = {}));
//# sourceMappingURL=index.js.map