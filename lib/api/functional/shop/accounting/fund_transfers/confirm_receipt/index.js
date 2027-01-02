"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmReceipt = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirmReceipt(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmReceipt.METADATA,
        template: confirmReceipt.METADATA.path,
        path: confirmReceipt.path(id, query),
    }, data);
}
exports.confirmReceipt = confirmReceipt;
(function (confirmReceipt) {
    confirmReceipt.METADATA = {
        method: "PUT",
        path: "/shop/accounting/fund-transfers/:id/confirm-receipt",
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
    confirmReceipt.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/fund-transfers/${encodeURIComponent(id?.toString() ?? "null")}/confirm-receipt`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmReceipt || (exports.confirmReceipt = confirmReceipt = {}));
//# sourceMappingURL=index.js.map