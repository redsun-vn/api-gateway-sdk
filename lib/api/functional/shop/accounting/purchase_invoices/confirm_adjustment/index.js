"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmAdjustment = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirmAdjustment(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmAdjustment.METADATA,
        template: confirmAdjustment.METADATA.path,
        path: confirmAdjustment.path(id, query),
    }, data);
}
exports.confirmAdjustment = confirmAdjustment;
(function (confirmAdjustment) {
    confirmAdjustment.METADATA = {
        method: "PUT",
        path: "/shop/accounting/purchase-invoices/:id/confirm-adjustment",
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
    confirmAdjustment.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/confirm-adjustment`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmAdjustment || (exports.confirmAdjustment = confirmAdjustment = {}));
//# sourceMappingURL=index.js.map