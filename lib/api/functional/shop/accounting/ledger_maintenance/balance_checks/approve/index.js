"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveOverwrite = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveOverwrite(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveOverwrite.METADATA,
        template: approveOverwrite.METADATA.path,
        path: approveOverwrite.path(id, query),
    }, data);
}
exports.approveOverwrite = approveOverwrite;
(function (approveOverwrite) {
    approveOverwrite.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-maintenance/balance-checks/:id/approve",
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
    approveOverwrite.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-maintenance/balance-checks/${encodeURIComponent(id?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveOverwrite || (exports.approveOverwrite = approveOverwrite = {}));
//# sourceMappingURL=index.js.map