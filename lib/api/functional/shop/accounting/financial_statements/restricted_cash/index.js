"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveRestrictedCash = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function saveRestrictedCash(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveRestrictedCash.METADATA,
        template: saveRestrictedCash.METADATA.path,
        path: saveRestrictedCash.path(id, query),
    }, data);
}
exports.saveRestrictedCash = saveRestrictedCash;
(function (saveRestrictedCash) {
    saveRestrictedCash.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/restricted-cash",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    saveRestrictedCash.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/restricted-cash`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveRestrictedCash || (exports.saveRestrictedCash = saveRestrictedCash = {}));
//# sourceMappingURL=index.js.map