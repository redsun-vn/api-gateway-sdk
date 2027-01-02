"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmSent = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirmSent(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmSent.METADATA,
        template: confirmSent.METADATA.path,
        path: confirmSent.path(id, query),
    }, data);
}
exports.confirmSent = confirmSent;
(function (confirmSent) {
    confirmSent.METADATA = {
        method: "PUT",
        path: "/shop/accounting/fund-transfers/:id/confirm-sent",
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
    confirmSent.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/fund-transfers/${encodeURIComponent(id?.toString() ?? "null")}/confirm-sent`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmSent || (exports.confirmSent = confirmSent = {}));
//# sourceMappingURL=index.js.map