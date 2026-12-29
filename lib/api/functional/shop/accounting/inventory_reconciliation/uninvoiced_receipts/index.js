"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.receipts = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function receipts(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...receipts.METADATA,
        template: receipts.METADATA.path,
        path: receipts.path(query),
    });
}
exports.receipts = receipts;
(function (receipts) {
    receipts.METADATA = {
        method: "GET",
        path: "/shop/accounting/inventory-reconciliation/uninvoiced-receipts",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    receipts.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/inventory-reconciliation/uninvoiced-receipts";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(receipts || (exports.receipts = receipts = {}));
//# sourceMappingURL=index.js.map