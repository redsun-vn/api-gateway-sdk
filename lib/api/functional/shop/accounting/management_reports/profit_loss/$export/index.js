"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportProfitLoss = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function exportProfitLoss(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...exportProfitLoss.METADATA,
        template: exportProfitLoss.METADATA.path,
        path: exportProfitLoss.path(query),
    });
}
exports.exportProfitLoss = exportProfitLoss;
(function (exportProfitLoss) {
    exportProfitLoss.METADATA = {
        method: "GET",
        path: "/shop/accounting/management-reports/profit-loss/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    exportProfitLoss.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/management-reports/profit-loss/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(exportProfitLoss || (exports.exportProfitLoss = exportProfitLoss = {}));
//# sourceMappingURL=index.js.map