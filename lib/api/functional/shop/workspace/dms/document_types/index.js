"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteDocumentType = exports.updateDocumentType = exports.createDocumentType = exports.listDocumentTypes = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function listDocumentTypes(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listDocumentTypes.METADATA,
        template: listDocumentTypes.METADATA.path,
        path: listDocumentTypes.path(query),
    });
}
exports.listDocumentTypes = listDocumentTypes;
(function (listDocumentTypes) {
    listDocumentTypes.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/document-types",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listDocumentTypes.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/document-types";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(listDocumentTypes || (exports.listDocumentTypes = listDocumentTypes = {}));
async function createDocumentType(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createDocumentType.METADATA,
        template: createDocumentType.METADATA.path,
        path: createDocumentType.path(),
    }, body);
}
exports.createDocumentType = createDocumentType;
(function (createDocumentType) {
    createDocumentType.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/document-types",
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
    createDocumentType.path = () => "/shop/workspace/dms/document-types";
})(createDocumentType || (exports.createDocumentType = createDocumentType = {}));
async function updateDocumentType(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...updateDocumentType.METADATA,
        template: updateDocumentType.METADATA.path,
        path: updateDocumentType.path(id),
    }, body);
}
exports.updateDocumentType = updateDocumentType;
(function (updateDocumentType) {
    updateDocumentType.METADATA = {
        method: "PATCH",
        path: "/shop/workspace/dms/document-types/:id",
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
    updateDocumentType.path = (id) => `/shop/workspace/dms/document-types/${encodeURIComponent(id?.toString() ?? "null")}`;
})(updateDocumentType || (exports.updateDocumentType = updateDocumentType = {}));
async function deleteDocumentType(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteDocumentType.METADATA,
        template: deleteDocumentType.METADATA.path,
        path: deleteDocumentType.path(id),
    });
}
exports.deleteDocumentType = deleteDocumentType;
(function (deleteDocumentType) {
    deleteDocumentType.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/document-types/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteDocumentType.path = (id) => `/shop/workspace/dms/document-types/${encodeURIComponent(id?.toString() ?? "null")}`;
})(deleteDocumentType || (exports.deleteDocumentType = deleteDocumentType = {}));
//# sourceMappingURL=index.js.map