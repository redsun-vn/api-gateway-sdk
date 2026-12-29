"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteLine = exports.saveLines = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function saveLines(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveLines.METADATA,
        template: saveLines.METADATA.path,
        path: saveLines.path(id),
    }, data);
}
exports.saveLines = saveLines;
(function (saveLines) {
    saveLines.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stocktakes/:id/lines",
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
    saveLines.path = (id) => `/shop/inventory/stocktakes/${encodeURIComponent(id?.toString() ?? "null")}/lines`;
})(saveLines || (exports.saveLines = saveLines = {}));
async function deleteLine(connection, id, line_id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteLine.METADATA,
        template: deleteLine.METADATA.path,
        path: deleteLine.path(id, line_id),
    });
}
exports.deleteLine = deleteLine;
(function (deleteLine) {
    deleteLine.METADATA = {
        method: "DELETE",
        path: "/shop/inventory/stocktakes/:id/lines/:lineId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteLine.path = (id, line_id) => `/shop/inventory/stocktakes/${encodeURIComponent(id?.toString() ?? "null")}/lines/${encodeURIComponent(line_id?.toString() ?? "null")}`;
})(deleteLine || (exports.deleteLine = deleteLine = {}));
//# sourceMappingURL=index.js.map