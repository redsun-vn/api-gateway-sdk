"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verificationReport = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function verificationReport(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...verificationReport.METADATA,
        template: verificationReport.METADATA.path,
        path: verificationReport.path(query),
    });
}
exports.verificationReport = verificationReport;
(function (verificationReport) {
    verificationReport.METADATA = {
        method: "GET",
        path: "/shop/accounting/posting-queue/verification-report",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    verificationReport.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/posting-queue/verification-report";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(verificationReport || (exports.verificationReport = verificationReport = {}));
//# sourceMappingURL=index.js.map