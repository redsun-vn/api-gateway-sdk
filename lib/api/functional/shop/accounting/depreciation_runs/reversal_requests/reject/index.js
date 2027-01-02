"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectReversal = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectReversal(connection, id, requestId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectReversal.METADATA,
        template: rejectReversal.METADATA.path,
        path: rejectReversal.path(id, requestId, query),
    }, data);
}
exports.rejectReversal = rejectReversal;
(function (rejectReversal) {
    rejectReversal.METADATA = {
        method: "PUT",
        path: "/shop/accounting/depreciation-runs/:id/reversal-requests/:requestId/reject",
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
    rejectReversal.path = (id, requestId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/depreciation-runs/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests/${encodeURIComponent(requestId?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectReversal || (exports.rejectReversal = rejectReversal = {}));
//# sourceMappingURL=index.js.map