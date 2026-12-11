"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.previewVariables = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function previewVariables(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...previewVariables.METADATA,
        template: previewVariables.METADATA.path,
        path: previewVariables.path(id),
    });
}
exports.previewVariables = previewVariables;
(function (previewVariables) {
    previewVariables.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/preview-variables",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    previewVariables.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/preview-variables`;
})(previewVariables || (exports.previewVariables = previewVariables = {}));
//# sourceMappingURL=index.js.map