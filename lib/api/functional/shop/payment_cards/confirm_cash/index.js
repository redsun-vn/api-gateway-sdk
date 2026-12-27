"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmCash = exports.confirmCashMany = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirmCashMany(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmCashMany.METADATA,
        template: confirmCashMany.METADATA.path,
        path: confirmCashMany.path(query),
    }, data);
}
exports.confirmCashMany = confirmCashMany;
(function (confirmCashMany) {
    confirmCashMany.METADATA = {
        method: "PUT",
        path: "/shop/payment-cards/confirm-cash",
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
    confirmCashMany.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/payment-cards/confirm-cash";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmCashMany || (exports.confirmCashMany = confirmCashMany = {}));
async function confirmCash(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmCash.METADATA,
        template: confirmCash.METADATA.path,
        path: confirmCash.path(id, query),
    }, data);
}
exports.confirmCash = confirmCash;
(function (confirmCash) {
    confirmCash.METADATA = {
        method: "PUT",
        path: "/shop/payment-cards/:id/confirm-cash",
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
    confirmCash.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/payment-cards/${encodeURIComponent(id?.toString() ?? "null")}/confirm-cash`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmCash || (exports.confirmCash = confirmCash = {}));
//# sourceMappingURL=index.js.map