"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.items = exports.parties = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function parties(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...parties.METADATA,
        template: parties.METADATA.path,
        path: parties.path(query),
    });
}
exports.parties = parties;
(function (parties) {
    parties.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-settlements/eligible-parties",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    parties.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-settlements/eligible-parties";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(parties || (exports.parties = parties = {}));
async function items(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...items.METADATA,
        template: items.METADATA.path,
        path: items.path(query),
    });
}
exports.items = items;
(function (items) {
    items.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-settlements/eligible-parties/items",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    items.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-settlements/eligible-parties/items";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(items || (exports.items = items = {}));
//# sourceMappingURL=index.js.map