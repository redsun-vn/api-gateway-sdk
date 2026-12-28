"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.move = exports.useAdvance = exports.list = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function list(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...list.METADATA,
        template: list.METADATA.path,
        path: list.path(query),
    });
}
exports.list = list;
(function (list) {
    list.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-settlements/allocations",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    list.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-settlements/allocations";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function useAdvance(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...useAdvance.METADATA,
        template: useAdvance.METADATA.path,
        path: useAdvance.path(query),
    }, data);
}
exports.useAdvance = useAdvance;
(function (useAdvance) {
    useAdvance.METADATA = {
        method: "POST",
        path: "/shop/accounting/debt-settlements/allocations",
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
    useAdvance.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-settlements/allocations";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(useAdvance || (exports.useAdvance = useAdvance = {}));
async function move(connection, debtId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...move.METADATA,
        template: move.METADATA.path,
        path: move.path(debtId, query),
    }, data);
}
exports.move = move;
(function (move) {
    move.METADATA = {
        method: "PUT",
        path: "/shop/accounting/debt-settlements/allocations/:debtId/move",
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
    move.path = (debtId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/debt-settlements/allocations/${encodeURIComponent(debtId?.toString() ?? "null")}/move`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(move || (exports.move = move = {}));
//# sourceMappingURL=index.js.map