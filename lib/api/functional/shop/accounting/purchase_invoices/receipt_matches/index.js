"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.matchReceipts = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function matchReceipts(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...matchReceipts.METADATA,
        template: matchReceipts.METADATA.path,
        path: matchReceipts.path(id, query),
    }, data);
}
exports.matchReceipts = matchReceipts;
(function (matchReceipts) {
    matchReceipts.METADATA = {
        method: "PUT",
        path: "/shop/accounting/purchase-invoices/:id/receipt-matches",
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
    matchReceipts.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/receipt-matches`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(matchReceipts || (exports.matchReceipts = matchReceipts = {}));
//# sourceMappingURL=index.js.map