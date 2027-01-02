"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdrawReversal = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function withdrawReversal(connection, id, requestId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdrawReversal.METADATA,
        template: withdrawReversal.METADATA.path,
        path: withdrawReversal.path(id, requestId, query),
    });
}
exports.withdrawReversal = withdrawReversal;
(function (withdrawReversal) {
    withdrawReversal.METADATA = {
        method: "PUT",
        path: "/shop/accounting/depreciation-runs/:id/reversal-requests/:requestId/withdraw",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdrawReversal.path = (id, requestId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/depreciation-runs/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests/${encodeURIComponent(requestId?.toString() ?? "null")}/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdrawReversal || (exports.withdrawReversal = withdrawReversal = {}));
//# sourceMappingURL=index.js.map