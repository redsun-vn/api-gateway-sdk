"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.add = exports.open = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function open(connection, id, fileId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...open.METADATA,
        template: open.METADATA.path,
        path: open.path(id, fileId, query),
    });
}
exports.open = open;
(function (open) {
    open.METADATA = {
        method: "GET",
        path: "/shop/accounting/sales-invoices/:id/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    open.path = (id, fileId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/sales-invoices/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(open || (exports.open = open = {}));
async function add(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...add.METADATA,
        template: add.METADATA.path,
        path: add.path(id, query),
    }, data);
}
exports.add = add;
(function (add) {
    add.METADATA = {
        method: "POST",
        path: "/shop/accounting/sales-invoices/:id/attachments",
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
    add.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/sales-invoices/${encodeURIComponent(id?.toString() ?? "null")}/attachments`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(add || (exports.add = add = {}));
async function remove(connection, id, fileId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...remove.METADATA,
        template: remove.METADATA.path,
        path: remove.path(id, fileId, query),
    });
}
exports.remove = remove;
(function (remove) {
    remove.METADATA = {
        method: "DELETE",
        path: "/shop/accounting/sales-invoices/:id/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    remove.path = (id, fileId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/sales-invoices/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(remove || (exports.remove = remove = {}));
//# sourceMappingURL=index.js.map