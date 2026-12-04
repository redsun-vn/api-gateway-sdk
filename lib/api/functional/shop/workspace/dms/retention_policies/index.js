"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteRetention = exports.upsertRetention = exports.listRetention = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function listRetention(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listRetention.METADATA,
        template: listRetention.METADATA.path,
        path: listRetention.path(),
    });
}
exports.listRetention = listRetention;
(function (listRetention) {
    listRetention.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/retention-policies",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listRetention.path = () => "/shop/workspace/dms/retention-policies";
})(listRetention || (exports.listRetention = listRetention = {}));
async function upsertRetention(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...upsertRetention.METADATA,
        template: upsertRetention.METADATA.path,
        path: upsertRetention.path(),
    }, body);
}
exports.upsertRetention = upsertRetention;
(function (upsertRetention) {
    upsertRetention.METADATA = {
        method: "PUT",
        path: "/shop/workspace/dms/retention-policies",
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
    upsertRetention.path = () => "/shop/workspace/dms/retention-policies";
})(upsertRetention || (exports.upsertRetention = upsertRetention = {}));
async function deleteRetention(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteRetention.METADATA,
        template: deleteRetention.METADATA.path,
        path: deleteRetention.path(id),
    });
}
exports.deleteRetention = deleteRetention;
(function (deleteRetention) {
    deleteRetention.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/retention-policies/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteRetention.path = (id) => `/shop/workspace/dms/retention-policies/${encodeURIComponent(id?.toString() ?? "null")}`;
})(deleteRetention || (exports.deleteRetention = deleteRetention = {}));
//# sourceMappingURL=index.js.map