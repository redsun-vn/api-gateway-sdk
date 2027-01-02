"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.linkOrder = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function linkOrder(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...linkOrder.METADATA,
        template: linkOrder.METADATA.path,
        path: linkOrder.path(id, query),
    }, data);
}
exports.linkOrder = linkOrder;
(function (linkOrder) {
    linkOrder.METADATA = {
        method: "PUT",
        path: "/shop/accounting/sales-invoices/:id/order-links",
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
    linkOrder.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/sales-invoices/${encodeURIComponent(id?.toString() ?? "null")}/order-links`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(linkOrder || (exports.linkOrder = linkOrder = {}));
//# sourceMappingURL=index.js.map