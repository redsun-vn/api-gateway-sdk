"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.taxSuggestion = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function taxSuggestion(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...taxSuggestion.METADATA,
        template: taxSuggestion.METADATA.path,
        path: taxSuggestion.path(query),
    });
}
exports.taxSuggestion = taxSuggestion;
(function (taxSuggestion) {
    taxSuggestion.METADATA = {
        method: "GET",
        path: "/shop/accounting/closing-runs/tax-suggestion",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    taxSuggestion.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/closing-runs/tax-suggestion";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(taxSuggestion || (exports.taxSuggestion = taxSuggestion = {}));
//# sourceMappingURL=index.js.map