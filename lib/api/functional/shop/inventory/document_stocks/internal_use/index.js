"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.internalUse = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function internalUse(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...internalUse.METADATA,
        template: internalUse.METADATA.path,
        path: internalUse.path(query),
    });
}
exports.internalUse = internalUse;
(function (internalUse) {
    internalUse.METADATA = {
        method: "GET",
        path: "/shop/inventory/document-stocks/internal-use",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    internalUse.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/inventory/document-stocks/internal-use";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(internalUse || (exports.internalUse = internalUse = {}));
//# sourceMappingURL=index.js.map