"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveOfficial = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveOfficial(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveOfficial.METADATA,
        template: approveOfficial.METADATA.path,
        path: approveOfficial.path(id, query),
    }, data);
}
exports.approveOfficial = approveOfficial;
(function (approveOfficial) {
    approveOfficial.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-state/official-requests/:id/approve",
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
    approveOfficial.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-state/official-requests/${encodeURIComponent(id?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveOfficial || (exports.approveOfficial = approveOfficial = {}));
//# sourceMappingURL=index.js.map