"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.report = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function report(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...report.METADATA,
        template: report.METADATA.path,
        path: report.path(query),
    });
}
exports.report = report;
(function (report) {
    report.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/goals",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    report.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/reports/goals";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(report || (exports.report = report = {}));
//# sourceMappingURL=index.js.map