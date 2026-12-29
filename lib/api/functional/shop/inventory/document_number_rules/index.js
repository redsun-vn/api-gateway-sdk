"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.remove = exports.save = exports.preview = exports.history = exports.list = void 0;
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
        path: "/shop/inventory/document-number-rules",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    list.path = () => "/shop/inventory/document-number-rules";
})(list || (exports.list = list = {}));
async function history(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...history.METADATA,
        template: history.METADATA.path,
        path: history.path(),
    });
}
exports.history = history;
(function (history) {
    history.METADATA = {
        method: "GET",
        path: "/shop/inventory/document-number-rules/history",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    history.path = () => "/shop/inventory/document-number-rules/history";
})(history || (exports.history = history = {}));
async function preview(connection, document_type, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...preview.METADATA,
        template: preview.METADATA.path,
        path: preview.path(document_type, query),
    });
}
exports.preview = preview;
(function (preview) {
    preview.METADATA = {
        method: "GET",
        path: "/shop/inventory/document-number-rules/:documentType/preview",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    preview.path = (document_type, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/inventory/document-number-rules/${encodeURIComponent(document_type?.toString() ?? "null")}/preview`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(preview || (exports.preview = preview = {}));
async function save(connection, document_type, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...save.METADATA,
        template: save.METADATA.path,
        path: save.path(document_type),
    }, data);
}
exports.save = save;
(function (save) {
    save.METADATA = {
        method: "PUT",
        path: "/shop/inventory/document-number-rules/:documentType",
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
    save.path = (document_type) => `/shop/inventory/document-number-rules/${encodeURIComponent(document_type?.toString() ?? "null")}`;
})(save || (exports.save = save = {}));
async function remove(connection, document_type, { branch_id }) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...remove.METADATA,
        template: remove.METADATA.path,
        path: remove.path(document_type, { branch_id }),
    });
}
exports.remove = remove;
(function (remove) {
    remove.METADATA = {
        method: "DELETE",
        path: "/shop/inventory/document-number-rules/:documentType",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    remove.path = (document_type, { branch_id }) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries({ branch_id }))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/inventory/document-number-rules/${encodeURIComponent(document_type?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(remove || (exports.remove = remove = {}));
//# sourceMappingURL=index.js.map