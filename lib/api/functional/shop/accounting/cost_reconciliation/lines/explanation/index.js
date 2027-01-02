"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.explain = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function explain(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...explain.METADATA,
        template: explain.METADATA.path,
        path: explain.path(id, query),
    }, data);
}
exports.explain = explain;
(function (explain) {
    explain.METADATA = {
        method: "PUT",
        path: "/shop/accounting/cost-reconciliation/lines/:id/explanation",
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
    explain.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cost-reconciliation/lines/${encodeURIComponent(id?.toString() ?? "null")}/explanation`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(explain || (exports.explain = explain = {}));
//# sourceMappingURL=index.js.map