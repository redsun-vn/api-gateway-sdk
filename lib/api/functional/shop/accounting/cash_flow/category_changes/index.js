"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findCategoryChanges = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findCategoryChanges(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findCategoryChanges.METADATA,
        template: findCategoryChanges.METADATA.path,
        path: findCategoryChanges.path(query),
    });
}
exports.findCategoryChanges = findCategoryChanges;
(function (findCategoryChanges) {
    findCategoryChanges.METADATA = {
        method: "GET",
        path: "/shop/accounting/cash-flow/category-changes",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findCategoryChanges.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cash-flow/category-changes";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findCategoryChanges || (exports.findCategoryChanges = findCategoryChanges = {}));
//# sourceMappingURL=index.js.map