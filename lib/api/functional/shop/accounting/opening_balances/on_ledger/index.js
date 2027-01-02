"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.onLedger = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function onLedger(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...onLedger.METADATA,
        template: onLedger.METADATA.path,
        path: onLedger.path(query),
    });
}
exports.onLedger = onLedger;
(function (onLedger) {
    onLedger.METADATA = {
        method: "GET",
        path: "/shop/accounting/opening-balances/on-ledger",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    onLedger.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/opening-balances/on-ledger";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(onLedger || (exports.onLedger = onLedger = {}));
//# sourceMappingURL=index.js.map