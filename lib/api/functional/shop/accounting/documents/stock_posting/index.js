"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findStockPosting = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findStockPosting(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findStockPosting.METADATA,
        template: findStockPosting.METADATA.path,
        path: findStockPosting.path(query),
    });
}
exports.findStockPosting = findStockPosting;
(function (findStockPosting) {
    findStockPosting.METADATA = {
        method: "GET",
        path: "/shop/accounting/documents/stock-posting",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findStockPosting.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/documents/stock-posting";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findStockPosting || (exports.findStockPosting = findStockPosting = {}));
//# sourceMappingURL=index.js.map