"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.embeddingStatus = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function embeddingStatus(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...embeddingStatus.METADATA,
        template: embeddingStatus.METADATA.path,
        path: embeddingStatus.path(),
    });
}
exports.embeddingStatus = embeddingStatus;
(function (embeddingStatus) {
    embeddingStatus.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/embedding-status",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    embeddingStatus.path = () => "/shop/workspace/dms/embedding-status";
})(embeddingStatus || (exports.embeddingStatus = embeddingStatus = {}));
//# sourceMappingURL=index.js.map