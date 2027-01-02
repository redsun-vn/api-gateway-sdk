"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findExplanations = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findExplanations(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findExplanations.METADATA,
        template: findExplanations.METADATA.path,
        path: findExplanations.path(id, query),
    });
}
exports.findExplanations = findExplanations;
(function (findExplanations) {
    findExplanations.METADATA = {
        method: "GET",
        path: "/shop/accounting/cost-reconciliation/lines/:id/explanations",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findExplanations.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cost-reconciliation/lines/${encodeURIComponent(id?.toString() ?? "null")}/explanations`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findExplanations || (exports.findExplanations = findExplanations = {}));
//# sourceMappingURL=index.js.map