"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.printProfitLoss = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function printProfitLoss(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...printProfitLoss.METADATA,
        template: printProfitLoss.METADATA.path,
        path: printProfitLoss.path(query),
    });
}
exports.printProfitLoss = printProfitLoss;
(function (printProfitLoss) {
    printProfitLoss.METADATA = {
        method: "GET",
        path: "/shop/accounting/management-reports/profit-loss/print",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    printProfitLoss.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/management-reports/profit-loss/print";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(printProfitLoss || (exports.printProfitLoss = printProfitLoss = {}));
//# sourceMappingURL=index.js.map