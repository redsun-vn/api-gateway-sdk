"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cards = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function cards(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...cards.METADATA,
        template: cards.METADATA.path,
        path: cards.path(id),
    });
}
exports.cards = cards;
(function (cards) {
    cards.METADATA = {
        method: "GET",
        path: "/shop/inventory/stock-destroys/:id/prepaid-cards",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    cards.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/prepaid-cards`;
})(cards || (exports.cards = cards = {}));
//# sourceMappingURL=index.js.map