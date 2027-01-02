"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findEntries = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findEntries(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findEntries.METADATA,
        template: findEntries.METADATA.path,
        path: findEntries.path(id, query),
    });
}
exports.findEntries = findEntries;
(function (findEntries) {
    findEntries.METADATA = {
        method: "GET",
        path: "/shop/accounting/cost-reconciliation/lines/:id/entries",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findEntries.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cost-reconciliation/lines/${encodeURIComponent(id?.toString() ?? "null")}/entries`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findEntries || (exports.findEntries = findEntries = {}));
//# sourceMappingURL=index.js.map