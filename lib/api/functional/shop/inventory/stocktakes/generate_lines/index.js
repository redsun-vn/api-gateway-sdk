"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.generateLines = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function generateLines(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...generateLines.METADATA,
        template: generateLines.METADATA.path,
        path: generateLines.path(id),
    }, data);
}
exports.generateLines = generateLines;
(function (generateLines) {
    generateLines.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stocktakes/:id/generate-lines",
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
    generateLines.path = (id) => `/shop/inventory/stocktakes/${encodeURIComponent(id?.toString() ?? "null")}/generate-lines`;
})(generateLines || (exports.generateLines = generateLines = {}));
//# sourceMappingURL=index.js.map