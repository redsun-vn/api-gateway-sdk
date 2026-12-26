"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.lookup = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function lookup(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...lookup.METADATA,
        template: lookup.METADATA.path,
        path: lookup.path(query),
    });
}
exports.lookup = lookup;
(function (lookup) {
    lookup.METADATA = {
        method: "GET",
        path: "/shop/accounting/documents/lookup",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    lookup.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/documents/lookup";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(lookup || (exports.lookup = lookup = {}));
//# sourceMappingURL=index.js.map