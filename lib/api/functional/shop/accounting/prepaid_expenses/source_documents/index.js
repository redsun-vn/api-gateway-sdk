"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sources = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function sources(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...sources.METADATA,
        template: sources.METADATA.path,
        path: sources.path(query),
    });
}
exports.sources = sources;
(function (sources) {
    sources.METADATA = {
        method: "GET",
        path: "/shop/accounting/prepaid-expenses/source-documents",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    sources.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/prepaid-expenses/source-documents";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(sources || (exports.sources = sources = {}));
//# sourceMappingURL=index.js.map