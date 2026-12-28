"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createCount = exports.count = exports.counts = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function counts(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...counts.METADATA,
        template: counts.METADATA.path,
        path: counts.path(query),
    });
}
exports.counts = counts;
(function (counts) {
    counts.METADATA = {
        method: "GET",
        path: "/shop/accounting/cash-ledger/cash-counts",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    counts.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cash-ledger/cash-counts";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(counts || (exports.counts = counts = {}));
async function count(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...count.METADATA,
        template: count.METADATA.path,
        path: count.path(id, query),
    });
}
exports.count = count;
(function (count) {
    count.METADATA = {
        method: "GET",
        path: "/shop/accounting/cash-ledger/cash-counts/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    count.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cash-ledger/cash-counts/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(count || (exports.count = count = {}));
async function createCount(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createCount.METADATA,
        template: createCount.METADATA.path,
        path: createCount.path(query),
    }, data);
}
exports.createCount = createCount;
(function (createCount) {
    createCount.METADATA = {
        method: "POST",
        path: "/shop/accounting/cash-ledger/cash-counts",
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
    createCount.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cash-ledger/cash-counts";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(createCount || (exports.createCount = createCount = {}));
//# sourceMappingURL=index.js.map