"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taxFilingFile = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function taxFilingFile(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...taxFilingFile.METADATA,
        template: taxFilingFile.METADATA.path,
        path: taxFilingFile.path(id, query),
    });
}
exports.taxFilingFile = taxFilingFile;
(function (taxFilingFile) {
    taxFilingFile.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/:id/tax-filing-file",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    taxFilingFile.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/tax-filing-file`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(taxFilingFile || (exports.taxFilingFile = taxFilingFile = {}));
//# sourceMappingURL=index.js.map