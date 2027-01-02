"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.orderOptions = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function orderOptions(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...orderOptions.METADATA,
        template: orderOptions.METADATA.path,
        path: orderOptions.path(query),
    });
}
exports.orderOptions = orderOptions;
(function (orderOptions) {
    orderOptions.METADATA = {
        method: "GET",
        path: "/shop/accounting/sales-invoices/order-options",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    orderOptions.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/sales-invoices/order-options";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(orderOptions || (exports.orderOptions = orderOptions = {}));
//# sourceMappingURL=index.js.map