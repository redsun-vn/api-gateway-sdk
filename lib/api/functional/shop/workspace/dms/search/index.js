"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.suggest = exports.search = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function search(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...search.METADATA,
        template: search.METADATA.path,
        path: search.path(query),
    });
}
exports.search = search;
(function (search) {
    search.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/search",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    search.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/search";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(search || (exports.search = search = {}));
async function suggest(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...suggest.METADATA,
        template: suggest.METADATA.path,
        path: suggest.path(query),
    });
}
exports.suggest = suggest;
(function (suggest) {
    suggest.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/search/suggest",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    suggest.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/search/suggest";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(suggest || (exports.suggest = suggest = {}));
//# sourceMappingURL=index.js.map