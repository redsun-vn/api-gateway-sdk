"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resultsOf = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function resultsOf(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...resultsOf.METADATA,
        template: resultsOf.METADATA.path,
        path: resultsOf.path(query),
    });
}
exports.resultsOf = resultsOf;
(function (resultsOf) {
    resultsOf.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/marketing-campaigns/results",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    resultsOf.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/marketing-campaigns/results";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(resultsOf || (exports.resultsOf = resultsOf = {}));
//# sourceMappingURL=index.js.map