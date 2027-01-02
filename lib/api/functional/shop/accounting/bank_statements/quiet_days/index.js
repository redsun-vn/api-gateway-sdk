"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.declareQuiet = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function declareQuiet(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...declareQuiet.METADATA,
        template: declareQuiet.METADATA.path,
        path: declareQuiet.path(id, query),
    }, data);
}
exports.declareQuiet = declareQuiet;
(function (declareQuiet) {
    declareQuiet.METADATA = {
        method: "PUT",
        path: "/shop/accounting/bank-statements/:id/quiet-days",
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
    declareQuiet.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/bank-statements/${encodeURIComponent(id?.toString() ?? "null")}/quiet-days`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(declareQuiet || (exports.declareQuiet = declareQuiet = {}));
//# sourceMappingURL=index.js.map