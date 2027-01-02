"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rateHistory = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rateHistory(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...rateHistory.METADATA,
        template: rateHistory.METADATA.path,
        path: rateHistory.path(id, query),
    });
}
exports.rateHistory = rateHistory;
(function (rateHistory) {
    rateHistory.METADATA = {
        method: "GET",
        path: "/shop/accounting/currencies/rates/:id/history",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    rateHistory.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/currencies/rates/${encodeURIComponent(id?.toString() ?? "null")}/history`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rateHistory || (exports.rateHistory = rateHistory = {}));
//# sourceMappingURL=index.js.map