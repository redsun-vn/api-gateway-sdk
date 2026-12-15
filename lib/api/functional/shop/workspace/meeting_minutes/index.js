"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.publish = exports.get = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function get(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...get.METADATA,
        template: get.METADATA.path,
        path: get.path(id),
    });
}
exports.get = get;
(function (get) {
    get.METADATA = {
        method: "GET",
        path: "/shop/workspace/meeting-minutes/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    get.path = (id) => `/shop/workspace/meeting-minutes/${encodeURIComponent(id?.toString() ?? "null")}`;
})(get || (exports.get = get = {}));
async function publish(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...publish.METADATA,
        template: publish.METADATA.path,
        path: publish.path(id),
    }, body);
}
exports.publish = publish;
(function (publish) {
    publish.METADATA = {
        method: "POST",
        path: "/shop/workspace/meeting-minutes/:id/publish",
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
    publish.path = (id) => `/shop/workspace/meeting-minutes/${encodeURIComponent(id?.toString() ?? "null")}/publish`;
})(publish || (exports.publish = publish = {}));
//# sourceMappingURL=index.js.map