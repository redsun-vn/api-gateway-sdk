"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.archive = exports.update = exports.create = exports.available = exports.list = void 0;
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
        path: "/shop/workspace/meeting-rooms",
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
        const location = "/shop/workspace/meeting-rooms";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function available(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...available.METADATA,
        template: available.METADATA.path,
        path: available.path(query),
    });
}
exports.available = available;
(function (available) {
    available.METADATA = {
        method: "GET",
        path: "/shop/workspace/meeting-rooms/available",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    available.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/meeting-rooms/available";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(available || (exports.available = available = {}));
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
        path: "/shop/workspace/meeting-rooms",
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
    create.path = () => "/shop/workspace/meeting-rooms";
})(create || (exports.create = create = {}));
async function update(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...update.METADATA,
        template: update.METADATA.path,
        path: update.path(id),
    }, body);
}
exports.update = update;
(function (update) {
    update.METADATA = {
        method: "PATCH",
        path: "/shop/workspace/meeting-rooms/:id",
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
    update.path = (id) => `/shop/workspace/meeting-rooms/${encodeURIComponent(id?.toString() ?? "null")}`;
})(update || (exports.update = update = {}));
async function archive(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...archive.METADATA,
        template: archive.METADATA.path,
        path: archive.path(id),
    });
}
exports.archive = archive;
(function (archive) {
    archive.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/meeting-rooms/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    archive.path = (id) => `/shop/workspace/meeting-rooms/${encodeURIComponent(id?.toString() ?? "null")}`;
})(archive || (exports.archive = archive = {}));
//# sourceMappingURL=index.js.map