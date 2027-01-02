"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.release = exports.heldOrders = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function heldOrders(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...heldOrders.METADATA,
        template: heldOrders.METADATA.path,
        path: heldOrders.path(query),
    });
}
exports.heldOrders = heldOrders;
(function (heldOrders) {
    heldOrders.METADATA = {
        method: "GET",
        path: "/shop/accounting/credit-holds",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    heldOrders.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/credit-holds";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(heldOrders || (exports.heldOrders = heldOrders = {}));
async function release(connection, orderId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...release.METADATA,
        template: release.METADATA.path,
        path: release.path(orderId, query),
    }, data);
}
exports.release = release;
(function (release) {
    release.METADATA = {
        method: "PUT",
        path: "/shop/accounting/credit-holds/:orderId/release",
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
    release.path = (orderId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/credit-holds/${encodeURIComponent(orderId?.toString() ?? "null")}/release`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(release || (exports.release = release = {}));
//# sourceMappingURL=index.js.map