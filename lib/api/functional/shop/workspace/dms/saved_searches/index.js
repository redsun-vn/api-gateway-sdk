"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteSaved = exports.updateSaved = exports.createSaved = exports.listSaved = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function listSaved(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listSaved.METADATA,
        template: listSaved.METADATA.path,
        path: listSaved.path(),
    });
}
exports.listSaved = listSaved;
(function (listSaved) {
    listSaved.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/saved-searches",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listSaved.path = () => "/shop/workspace/dms/saved-searches";
})(listSaved || (exports.listSaved = listSaved = {}));
async function createSaved(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createSaved.METADATA,
        template: createSaved.METADATA.path,
        path: createSaved.path(),
    }, body);
}
exports.createSaved = createSaved;
(function (createSaved) {
    createSaved.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/saved-searches",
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
    createSaved.path = () => "/shop/workspace/dms/saved-searches";
})(createSaved || (exports.createSaved = createSaved = {}));
async function updateSaved(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...updateSaved.METADATA,
        template: updateSaved.METADATA.path,
        path: updateSaved.path(id),
    }, body);
}
exports.updateSaved = updateSaved;
(function (updateSaved) {
    updateSaved.METADATA = {
        method: "PATCH",
        path: "/shop/workspace/dms/saved-searches/:id",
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
    updateSaved.path = (id) => `/shop/workspace/dms/saved-searches/${encodeURIComponent(id?.toString() ?? "null")}`;
})(updateSaved || (exports.updateSaved = updateSaved = {}));
async function deleteSaved(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteSaved.METADATA,
        template: deleteSaved.METADATA.path,
        path: deleteSaved.path(id),
    });
}
exports.deleteSaved = deleteSaved;
(function (deleteSaved) {
    deleteSaved.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/saved-searches/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteSaved.path = (id) => `/shop/workspace/dms/saved-searches/${encodeURIComponent(id?.toString() ?? "null")}`;
})(deleteSaved || (exports.deleteSaved = deleteSaved = {}));
//# sourceMappingURL=index.js.map