"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.explain = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function explain(connection, id, check_id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...explain.METADATA,
        template: explain.METADATA.path,
        path: explain.path(id, check_id, query),
    }, data);
}
exports.explain = explain;
(function (explain) {
    explain.METADATA = {
        method: "PUT",
        path: "/shop/accounting/cost-postings/statements/:id/checks/:checkId/explanation",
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
    explain.path = (id, check_id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cost-postings/statements/${encodeURIComponent(id?.toString() ?? "null")}/checks/${encodeURIComponent(check_id?.toString() ?? "null")}/explanation`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(explain || (exports.explain = explain = {}));
//# sourceMappingURL=index.js.map