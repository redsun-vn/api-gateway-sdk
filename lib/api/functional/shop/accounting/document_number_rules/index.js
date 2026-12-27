"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.save = exports.removeOfBranch = exports.preview = exports.history = exports.list = void 0;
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
        path: "/shop/accounting/document-number-rules",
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
        const location = "/shop/accounting/document-number-rules";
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
        path: "/shop/accounting/document-number-rules/history",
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
        const location = "/shop/accounting/document-number-rules/history";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(history || (exports.history = history = {}));
async function preview(connection, documentType, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...preview.METADATA,
        template: preview.METADATA.path,
        path: preview.path(documentType, query),
    });
}
exports.preview = preview;
(function (preview) {
    preview.METADATA = {
        method: "GET",
        path: "/shop/accounting/document-number-rules/:documentType/preview",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    preview.path = (documentType, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/document-number-rules/${encodeURIComponent(documentType?.toString() ?? "null")}/preview`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(preview || (exports.preview = preview = {}));
async function removeOfBranch(connection, documentType, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...removeOfBranch.METADATA,
        template: removeOfBranch.METADATA.path,
        path: removeOfBranch.path(documentType, query),
    });
}
exports.removeOfBranch = removeOfBranch;
(function (removeOfBranch) {
    removeOfBranch.METADATA = {
        method: "DELETE",
        path: "/shop/accounting/document-number-rules/:documentType",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    removeOfBranch.path = (documentType, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/document-number-rules/${encodeURIComponent(documentType?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(removeOfBranch || (exports.removeOfBranch = removeOfBranch = {}));
async function save(connection, documentType, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...save.METADATA,
        template: save.METADATA.path,
        path: save.path(documentType, query),
    }, data);
}
exports.save = save;
(function (save) {
    save.METADATA = {
        method: "PUT",
        path: "/shop/accounting/document-number-rules/:documentType",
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
    save.path = (documentType, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/document-number-rules/${encodeURIComponent(documentType?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(save || (exports.save = save = {}));
//# sourceMappingURL=index.js.map