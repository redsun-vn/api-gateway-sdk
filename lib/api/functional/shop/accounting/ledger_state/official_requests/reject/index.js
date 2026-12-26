"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectOfficial = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectOfficial(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectOfficial.METADATA,
        template: rejectOfficial.METADATA.path,
        path: rejectOfficial.path(id, query),
    }, data);
}
exports.rejectOfficial = rejectOfficial;
(function (rejectOfficial) {
    rejectOfficial.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-state/official-requests/:id/reject",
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
    rejectOfficial.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-state/official-requests/${encodeURIComponent(id?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectOfficial || (exports.rejectOfficial = rejectOfficial = {}));
//# sourceMappingURL=index.js.map