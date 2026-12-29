"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdrawReplacement = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function withdrawReplacement(connection, id, requestId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdrawReplacement.METADATA,
        template: withdrawReplacement.METADATA.path,
        path: withdrawReplacement.path(id, requestId, query),
    });
}
exports.withdrawReplacement = withdrawReplacement;
(function (withdrawReplacement) {
    withdrawReplacement.METADATA = {
        method: "PUT",
        path: "/shop/accounting/purchase-invoices/:id/replacement-requests/:requestId/withdraw",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdrawReplacement.path = (id, requestId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/replacement-requests/${encodeURIComponent(requestId?.toString() ?? "null")}/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdrawReplacement || (exports.withdrawReplacement = withdrawReplacement = {}));
//# sourceMappingURL=index.js.map