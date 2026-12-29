"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.open = exports.add = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function add(connection, id, { kind }, { file_id, file_name }) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...add.METADATA,
        template: add.METADATA.path,
        path: add.path(id, { kind }),
    }, { file_id, file_name });
}
exports.add = add;
(function (add) {
    add.METADATA = {
        method: "POST",
        path: "/shop/inventory/stock-destroys/:id/attachments",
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
    add.path = (id, { kind }) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries({ kind }))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/attachments`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(add || (exports.add = add = {}));
async function open(connection, id, fileId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...open.METADATA,
        template: open.METADATA.path,
        path: open.path(id, fileId),
    });
}
exports.open = open;
(function (open) {
    open.METADATA = {
        method: "GET",
        path: "/shop/inventory/stock-destroys/:id/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    open.path = (id, fileId) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
})(open || (exports.open = open = {}));
async function remove(connection, id, fileId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...remove.METADATA,
        template: remove.METADATA.path,
        path: remove.path(id, fileId),
    });
}
exports.remove = remove;
(function (remove) {
    remove.METADATA = {
        method: "DELETE",
        path: "/shop/inventory/stock-destroys/:id/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    remove.path = (id, fileId) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
})(remove || (exports.remove = remove = {}));
//# sourceMappingURL=index.js.map