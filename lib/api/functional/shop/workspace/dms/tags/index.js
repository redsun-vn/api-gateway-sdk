"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteTag = exports.updateTag = exports.createTag = exports.listTags = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function listTags(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listTags.METADATA,
        template: listTags.METADATA.path,
        path: listTags.path(query),
    });
}
exports.listTags = listTags;
(function (listTags) {
    listTags.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/tags",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listTags.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/tags";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(listTags || (exports.listTags = listTags = {}));
async function createTag(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createTag.METADATA,
        template: createTag.METADATA.path,
        path: createTag.path(),
    }, body);
}
exports.createTag = createTag;
(function (createTag) {
    createTag.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/tags",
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
    createTag.path = () => "/shop/workspace/dms/tags";
})(createTag || (exports.createTag = createTag = {}));
async function updateTag(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...updateTag.METADATA,
        template: updateTag.METADATA.path,
        path: updateTag.path(id),
    }, body);
}
exports.updateTag = updateTag;
(function (updateTag) {
    updateTag.METADATA = {
        method: "PATCH",
        path: "/shop/workspace/dms/tags/:id",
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
    updateTag.path = (id) => `/shop/workspace/dms/tags/${encodeURIComponent(id?.toString() ?? "null")}`;
})(updateTag || (exports.updateTag = updateTag = {}));
async function deleteTag(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteTag.METADATA,
        template: deleteTag.METADATA.path,
        path: deleteTag.path(id),
    });
}
exports.deleteTag = deleteTag;
(function (deleteTag) {
    deleteTag.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/tags/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteTag.path = (id) => `/shop/workspace/dms/tags/${encodeURIComponent(id?.toString() ?? "null")}`;
})(deleteTag || (exports.deleteTag = deleteTag = {}));
//# sourceMappingURL=index.js.map