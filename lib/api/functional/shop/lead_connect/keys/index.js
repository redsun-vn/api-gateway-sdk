"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.revoke = exports.regenerate = exports.create = exports.list = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function list(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...list.METADATA,
        template: list.METADATA.path,
        path: list.path(),
    });
}
exports.list = list;
(function (list) {
    list.METADATA = {
        method: "GET",
        path: "/shop/lead-connect/keys",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    list.path = () => "/shop/lead-connect/keys";
})(list || (exports.list = list = {}));
async function create(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...create.METADATA,
        template: create.METADATA.path,
        path: create.path(),
    }, body);
}
exports.create = create;
(function (create) {
    create.METADATA = {
        method: "POST",
        path: "/shop/lead-connect/keys",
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
    create.path = () => "/shop/lead-connect/keys";
})(create || (exports.create = create = {}));
async function regenerate(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...regenerate.METADATA,
        template: regenerate.METADATA.path,
        path: regenerate.path(id),
    });
}
exports.regenerate = regenerate;
(function (regenerate) {
    regenerate.METADATA = {
        method: "POST",
        path: "/shop/lead-connect/keys/:id/regenerate",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    regenerate.path = (id) => `/shop/lead-connect/keys/${encodeURIComponent(id?.toString() ?? "null")}/regenerate`;
})(regenerate || (exports.regenerate = regenerate = {}));
async function revoke(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...revoke.METADATA,
        template: revoke.METADATA.path,
        path: revoke.path(id),
    });
}
exports.revoke = revoke;
(function (revoke) {
    revoke.METADATA = {
        method: "POST",
        path: "/shop/lead-connect/keys/:id/revoke",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    revoke.path = (id) => `/shop/lead-connect/keys/${encodeURIComponent(id?.toString() ?? "null")}/revoke`;
})(revoke || (exports.revoke = revoke = {}));
//# sourceMappingURL=index.js.map