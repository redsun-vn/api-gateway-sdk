"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.recalculate = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function recalculate(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...recalculate.METADATA,
        template: recalculate.METADATA.path,
        path: recalculate.path(query),
    });
}
exports.recalculate = recalculate;
(function (recalculate) {
    recalculate.METADATA = {
        method: "POST",
        path: "/shop/accounting/ledger-maintenance/recalculate-balances",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    recalculate.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/ledger-maintenance/recalculate-balances";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(recalculate || (exports.recalculate = recalculate = {}));
//# sourceMappingURL=index.js.map