"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveReplacement = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveReplacement(connection, id, requestId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveReplacement.METADATA,
        template: approveReplacement.METADATA.path,
        path: approveReplacement.path(id, requestId, query),
    }, data);
}
exports.approveReplacement = approveReplacement;
(function (approveReplacement) {
    approveReplacement.METADATA = {
        method: "PUT",
        path: "/shop/accounting/purchase-invoices/:id/replacement-requests/:requestId/approve",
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
    approveReplacement.path = (id, requestId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/replacement-requests/${encodeURIComponent(requestId?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveReplacement || (exports.approveReplacement = approveReplacement = {}));
//# sourceMappingURL=index.js.map