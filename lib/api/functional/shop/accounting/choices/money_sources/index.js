"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.moneySources = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function moneySources(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...moneySources.METADATA,
        template: moneySources.METADATA.path,
        path: moneySources.path(query),
    });
}
exports.moneySources = moneySources;
(function (moneySources) {
    moneySources.METADATA = {
        method: "GET",
        path: "/shop/accounting/choices/money-sources",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    moneySources.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/choices/money-sources";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(moneySources || (exports.moneySources = moneySources = {}));
//# sourceMappingURL=index.js.map