"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.breakdown = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function breakdown(connection, reportCode, lineCode, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...breakdown.METADATA,
        template: breakdown.METADATA.path,
        path: breakdown.path(reportCode, lineCode, query),
    });
}
exports.breakdown = breakdown;
(function (breakdown) {
    breakdown.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/reports/:reportCode/lines/:lineCode/breakdown",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    breakdown.path = (reportCode, lineCode, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/reports/${encodeURIComponent(reportCode?.toString() ?? "null")}/lines/${encodeURIComponent(lineCode?.toString() ?? "null")}/breakdown`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(breakdown || (exports.breakdown = breakdown = {}));
//# sourceMappingURL=index.js.map