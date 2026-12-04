"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.retryExtraction = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function retryExtraction(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...retryExtraction.METADATA,
        template: retryExtraction.METADATA.path,
        path: retryExtraction.path(id),
    });
}
exports.retryExtraction = retryExtraction;
(function (retryExtraction) {
    retryExtraction.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/retry-extraction",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    retryExtraction.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/retry-extraction`;
})(retryExtraction || (exports.retryExtraction = retryExtraction = {}));
//# sourceMappingURL=index.js.map