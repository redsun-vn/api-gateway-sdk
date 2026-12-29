"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveReversal = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveReversal(connection, id, requestId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveReversal.METADATA,
        template: approveReversal.METADATA.path,
        path: approveReversal.path(id, requestId, query),
    }, data);
}
exports.approveReversal = approveReversal;
(function (approveReversal) {
    approveReversal.METADATA = {
        method: "PUT",
        path: "/shop/accounting/purchase-invoices/:id/reversal-requests/:requestId/approve",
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
    approveReversal.path = (id, requestId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests/${encodeURIComponent(requestId?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveReversal || (exports.approveReversal = approveReversal = {}));
//# sourceMappingURL=index.js.map