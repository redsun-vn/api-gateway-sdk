"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findStockPostings = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findStockPostings(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findStockPostings.METADATA,
        template: findStockPostings.METADATA.path,
        path: findStockPostings.path(query),
    });
}
exports.findStockPostings = findStockPostings;
(function (findStockPostings) {
    findStockPostings.METADATA = {
        method: "GET",
        path: "/shop/accounting/documents/stock-postings",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findStockPostings.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/documents/stock-postings";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findStockPostings || (exports.findStockPostings = findStockPostings = {}));
//# sourceMappingURL=index.js.map