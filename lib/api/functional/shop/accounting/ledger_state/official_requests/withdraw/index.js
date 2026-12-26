"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdrawOfficial = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function withdrawOfficial(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdrawOfficial.METADATA,
        template: withdrawOfficial.METADATA.path,
        path: withdrawOfficial.path(id, query),
    });
}
exports.withdrawOfficial = withdrawOfficial;
(function (withdrawOfficial) {
    withdrawOfficial.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-state/official-requests/:id/withdraw",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdrawOfficial.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-state/official-requests/${encodeURIComponent(id?.toString() ?? "null")}/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdrawOfficial || (exports.withdrawOfficial = withdrawOfficial = {}));
//# sourceMappingURL=index.js.map