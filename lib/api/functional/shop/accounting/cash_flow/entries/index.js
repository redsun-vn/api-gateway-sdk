"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveEntries = exports.findEntries = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findEntries(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findEntries.METADATA,
        template: findEntries.METADATA.path,
        path: findEntries.path(query),
    });
}
exports.findEntries = findEntries;
(function (findEntries) {
    findEntries.METADATA = {
        method: "GET",
        path: "/shop/accounting/cash-flow/entries",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findEntries.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cash-flow/entries";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findEntries || (exports.findEntries = findEntries = {}));
async function saveEntries(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveEntries.METADATA,
        template: saveEntries.METADATA.path,
        path: saveEntries.path(query),
    }, data);
}
exports.saveEntries = saveEntries;
(function (saveEntries) {
    saveEntries.METADATA = {
        method: "PUT",
        path: "/shop/accounting/cash-flow/entries",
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
    saveEntries.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cash-flow/entries";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveEntries || (exports.saveEntries = saveEntries = {}));
//# sourceMappingURL=index.js.map