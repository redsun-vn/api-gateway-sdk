"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assign = exports.documents = exports.history = exports.list = void 0;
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
        path: "/shop/accounting/debt-assignments",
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
        const location = "/shop/accounting/debt-assignments";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function history(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...history.METADATA,
        template: history.METADATA.path,
        path: history.path(query),
    });
}
exports.history = history;
(function (history) {
    history.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-assignments/history",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    history.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-assignments/history";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(history || (exports.history = history = {}));
async function documents(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...documents.METADATA,
        template: documents.METADATA.path,
        path: documents.path(query),
    });
}
exports.documents = documents;
(function (documents) {
    documents.METADATA = {
        method: "GET",
        path: "/shop/accounting/debt-assignments/documents",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    documents.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-assignments/documents";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(documents || (exports.documents = documents = {}));
async function assign(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...assign.METADATA,
        template: assign.METADATA.path,
        path: assign.path(query),
    }, data);
}
exports.assign = assign;
(function (assign) {
    assign.METADATA = {
        method: "PUT",
        path: "/shop/accounting/debt-assignments",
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
    assign.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-assignments";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(assign || (exports.assign = assign = {}));
//# sourceMappingURL=index.js.map