"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setAiExcluded = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function setAiExcluded(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...setAiExcluded.METADATA,
        template: setAiExcluded.METADATA.path,
        path: setAiExcluded.path(id),
    }, body);
}
exports.setAiExcluded = setAiExcluded;
(function (setAiExcluded) {
    setAiExcluded.METADATA = {
        method: "PUT",
        path: "/shop/workspace/dms/documents/:id/ai-excluded",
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
    setAiExcluded.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/ai-excluded`;
})(setAiExcluded || (exports.setAiExcluded = setAiExcluded = {}));
//# sourceMappingURL=index.js.map