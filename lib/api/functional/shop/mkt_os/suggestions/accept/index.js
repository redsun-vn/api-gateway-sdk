"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.acceptSuggestion = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function acceptSuggestion(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...acceptSuggestion.METADATA,
        template: acceptSuggestion.METADATA.path,
        path: acceptSuggestion.path(id),
    }, body);
}
exports.acceptSuggestion = acceptSuggestion;
(function (acceptSuggestion) {
    acceptSuggestion.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/suggestions/:id/accept",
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
    acceptSuggestion.path = (id) => `/shop/mkt-os/suggestions/${encodeURIComponent(id?.toString() ?? "null")}/accept`;
})(acceptSuggestion || (exports.acceptSuggestion = acceptSuggestion = {}));
//# sourceMappingURL=index.js.map