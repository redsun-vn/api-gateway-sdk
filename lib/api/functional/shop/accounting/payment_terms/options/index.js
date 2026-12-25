"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findOptions = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findOptions(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findOptions.METADATA,
        template: findOptions.METADATA.path,
        path: findOptions.path(query),
    });
}
exports.findOptions = findOptions;
(function (findOptions) {
    findOptions.METADATA = {
        method: "GET",
        path: "/shop/accounting/payment-terms/options",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findOptions.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/payment-terms/options";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findOptions || (exports.findOptions = findOptions = {}));
//# sourceMappingURL=index.js.map