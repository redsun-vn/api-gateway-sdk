"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteItem = exports.updateItem = exports.createItem = exports.mine = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function mine(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...mine.METADATA,
        template: mine.METADATA.path,
        path: mine.path(query),
    });
}
exports.mine = mine;
(function (mine) {
    mine.METADATA = {
        method: "GET",
        path: "/shop/workspace/meeting-action-items",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    mine.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/meeting-action-items";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(mine || (exports.mine = mine = {}));
async function createItem(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createItem.METADATA,
        template: createItem.METADATA.path,
        path: createItem.path(),
    }, body);
}
exports.createItem = createItem;
(function (createItem) {
    createItem.METADATA = {
        method: "POST",
        path: "/shop/workspace/meeting-action-items",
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
    createItem.path = () => "/shop/workspace/meeting-action-items";
})(createItem || (exports.createItem = createItem = {}));
async function updateItem(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...updateItem.METADATA,
        template: updateItem.METADATA.path,
        path: updateItem.path(id),
    }, body);
}
exports.updateItem = updateItem;
(function (updateItem) {
    updateItem.METADATA = {
        method: "PATCH",
        path: "/shop/workspace/meeting-action-items/:id",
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
    updateItem.path = (id) => `/shop/workspace/meeting-action-items/${encodeURIComponent(id?.toString() ?? "null")}`;
})(updateItem || (exports.updateItem = updateItem = {}));
async function deleteItem(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteItem.METADATA,
        template: deleteItem.METADATA.path,
        path: deleteItem.path(id),
    });
}
exports.deleteItem = deleteItem;
(function (deleteItem) {
    deleteItem.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/meeting-action-items/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteItem.path = (id) => `/shop/workspace/meeting-action-items/${encodeURIComponent(id?.toString() ?? "null")}`;
})(deleteItem || (exports.deleteItem = deleteItem = {}));
//# sourceMappingURL=index.js.map