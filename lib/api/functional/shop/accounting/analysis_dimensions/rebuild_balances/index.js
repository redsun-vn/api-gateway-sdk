"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rebuild = exports.rebuilds = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rebuilds(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...rebuilds.METADATA,
        template: rebuilds.METADATA.path,
        path: rebuilds.path(query),
    });
}
exports.rebuilds = rebuilds;
(function (rebuilds) {
    rebuilds.METADATA = {
        method: "GET",
        path: "/shop/accounting/analysis-dimensions/rebuild-balances",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    rebuilds.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/analysis-dimensions/rebuild-balances";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rebuilds || (exports.rebuilds = rebuilds = {}));
async function rebuild(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rebuild.METADATA,
        template: rebuild.METADATA.path,
        path: rebuild.path(query),
    }, data);
}
exports.rebuild = rebuild;
(function (rebuild) {
    rebuild.METADATA = {
        method: "POST",
        path: "/shop/accounting/analysis-dimensions/rebuild-balances",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    rebuild.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/analysis-dimensions/rebuild-balances";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rebuild || (exports.rebuild = rebuild = {}));
//# sourceMappingURL=index.js.map