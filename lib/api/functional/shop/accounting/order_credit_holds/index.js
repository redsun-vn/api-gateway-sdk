"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ofOrders = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function ofOrders(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...ofOrders.METADATA,
        template: ofOrders.METADATA.path,
        path: ofOrders.path(query),
    });
}
exports.ofOrders = ofOrders;
(function (ofOrders) {
    ofOrders.METADATA = {
        method: "GET",
        path: "/shop/accounting/order-credit-holds",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    ofOrders.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/order-credit-holds";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(ofOrders || (exports.ofOrders = ofOrders = {}));
//# sourceMappingURL=index.js.map