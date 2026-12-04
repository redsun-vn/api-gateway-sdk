"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.restore = exports.list = exports.createVersion = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function createVersion(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...createVersion.METADATA,
        template: createVersion.METADATA.path,
        path: createVersion.path(id, query),
    });
}
exports.createVersion = createVersion;
(function (createVersion) {
    createVersion.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/versions",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    createVersion.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/versions`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(createVersion || (exports.createVersion = createVersion = {}));
async function list(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...list.METADATA,
        template: list.METADATA.path,
        path: list.path(id),
    });
}
exports.list = list;
(function (list) {
    list.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id/versions",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    list.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/versions`;
})(list || (exports.list = list = {}));
async function restore(connection, id, versionId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...restore.METADATA,
        template: restore.METADATA.path,
        path: restore.path(id, versionId),
    });
}
exports.restore = restore;
(function (restore) {
    restore.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/versions/:versionId/restore",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    restore.path = (id, versionId) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/versions/${encodeURIComponent(versionId?.toString() ?? "null")}/restore`;
})(restore || (exports.restore = restore = {}));
//# sourceMappingURL=index.js.map