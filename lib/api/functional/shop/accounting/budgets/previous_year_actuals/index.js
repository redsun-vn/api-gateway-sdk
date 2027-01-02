"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.previousYear = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function previousYear(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...previousYear.METADATA,
        template: previousYear.METADATA.path,
        path: previousYear.path(query),
    });
}
exports.previousYear = previousYear;
(function (previousYear) {
    previousYear.METADATA = {
        method: "GET",
        path: "/shop/accounting/budgets/previous-year-actuals",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    previousYear.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budgets/previous-year-actuals";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(previousYear || (exports.previousYear = previousYear = {}));
//# sourceMappingURL=index.js.map