"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.items = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function items(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...items.METADATA,
        template: items.METADATA.path,
        path: items.path(query),
    });
}
exports.items = items;
(function (items) {
    items.METADATA = {
        method: "GET",
        path: "/shop/accounting/household-business-settings/uncategorized-items",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    items.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/household-business-settings/uncategorized-items";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(items || (exports.items = items = {}));
//# sourceMappingURL=index.js.map