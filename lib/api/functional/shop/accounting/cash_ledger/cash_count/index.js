"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.countFigures = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function countFigures(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...countFigures.METADATA,
        template: countFigures.METADATA.path,
        path: countFigures.path(query),
    });
}
exports.countFigures = countFigures;
(function (countFigures) {
    countFigures.METADATA = {
        method: "GET",
        path: "/shop/accounting/cash-ledger/cash-count",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    countFigures.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cash-ledger/cash-count";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(countFigures || (exports.countFigures = countFigures = {}));
//# sourceMappingURL=index.js.map