"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachBranches = exports.findBranches = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findBranches(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findBranches.METADATA,
        template: findBranches.METADATA.path,
        path: findBranches.path(id),
    });
}
exports.findBranches = findBranches;
(function (findBranches) {
    findBranches.METADATA = {
        method: "GET",
        path: "/shop/legal-entities/:id/branches",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findBranches.path = (id) => `/shop/legal-entities/${encodeURIComponent(id?.toString() ?? "null")}/branches`;
})(findBranches || (exports.findBranches = findBranches = {}));
async function attachBranches(connection, data, id) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...attachBranches.METADATA,
        template: attachBranches.METADATA.path,
        path: attachBranches.path(id),
    }, data);
}
exports.attachBranches = attachBranches;
(function (attachBranches) {
    attachBranches.METADATA = {
        method: "PUT",
        path: "/shop/legal-entities/:id/branches",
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
    attachBranches.path = (id) => `/shop/legal-entities/${encodeURIComponent(id?.toString() ?? "null")}/branches`;
})(attachBranches || (exports.attachBranches = attachBranches = {}));
//# sourceMappingURL=index.js.map