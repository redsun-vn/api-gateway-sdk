"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.declareItemTax = exports.findUntaxedItems = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findUntaxedItems(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findUntaxedItems.METADATA,
        template: findUntaxedItems.METADATA.path,
        path: findUntaxedItems.path(query),
    });
}
exports.findUntaxedItems = findUntaxedItems;
(function (findUntaxedItems) {
    findUntaxedItems.METADATA = {
        method: "GET",
        path: "/shop/accounting/posting-queue-item-taxes",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findUntaxedItems.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/posting-queue-item-taxes";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findUntaxedItems || (exports.findUntaxedItems = findUntaxedItems = {}));
async function declareItemTax(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...declareItemTax.METADATA,
        template: declareItemTax.METADATA.path,
        path: declareItemTax.path(query),
    }, data);
}
exports.declareItemTax = declareItemTax;
(function (declareItemTax) {
    declareItemTax.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue-item-taxes",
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
    declareItemTax.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/posting-queue-item-taxes";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(declareItemTax || (exports.declareItemTax = declareItemTax = {}));
//# sourceMappingURL=index.js.map