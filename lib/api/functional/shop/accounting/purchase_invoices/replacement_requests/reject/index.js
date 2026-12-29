"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectReplacement = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectReplacement(connection, id, requestId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectReplacement.METADATA,
        template: rejectReplacement.METADATA.path,
        path: rejectReplacement.path(id, requestId, query),
    }, data);
}
exports.rejectReplacement = rejectReplacement;
(function (rejectReplacement) {
    rejectReplacement.METADATA = {
        method: "PUT",
        path: "/shop/accounting/purchase-invoices/:id/replacement-requests/:requestId/reject",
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
    rejectReplacement.path = (id, requestId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/replacement-requests/${encodeURIComponent(requestId?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectReplacement || (exports.rejectReplacement = rejectReplacement = {}));
//# sourceMappingURL=index.js.map