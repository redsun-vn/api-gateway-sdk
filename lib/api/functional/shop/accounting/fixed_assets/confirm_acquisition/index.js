"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirm = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirm(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirm.METADATA,
        template: confirm.METADATA.path,
        path: confirm.path(id, query),
    }, data);
}
exports.confirm = confirm;
(function (confirm) {
    confirm.METADATA = {
        method: "PUT",
        path: "/shop/accounting/fixed-assets/:id/confirm-acquisition",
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
    confirm.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/fixed-assets/${encodeURIComponent(id?.toString() ?? "null")}/confirm-acquisition`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirm || (exports.confirm = confirm = {}));
//# sourceMappingURL=index.js.map