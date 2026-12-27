"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.change = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function change(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...change.METADATA,
        template: change.METADATA.path,
        path: change.path(id, query),
    }, data);
}
exports.change = change;
(function (change) {
    change.METADATA = {
        method: "PUT",
        path: "/shop/accounting/money-sources/:id/keepers",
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
    change.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/money-sources/${encodeURIComponent(id?.toString() ?? "null")}/keepers`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(change || (exports.change = change = {}));
//# sourceMappingURL=index.js.map