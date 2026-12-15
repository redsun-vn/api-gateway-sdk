"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.optimizationOf = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function optimizationOf(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...optimizationOf.METADATA,
        template: optimizationOf.METADATA.path,
        path: optimizationOf.path(id, query),
    });
}
exports.optimizationOf = optimizationOf;
(function (optimizationOf) {
    optimizationOf.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/optimization",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    optimizationOf.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/optimization`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(optimizationOf || (exports.optimizationOf = optimizationOf = {}));
//# sourceMappingURL=index.js.map