"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setDefault = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function setDefault(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...setDefault.METADATA,
        template: setDefault.METADATA.path,
        path: setDefault.path(id),
    });
}
exports.setDefault = setDefault;
(function (setDefault) {
    setDefault.METADATA = {
        method: "PUT",
        path: "/shop/legal-entities/:id/default",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    setDefault.path = (id) => `/shop/legal-entities/${encodeURIComponent(id?.toString() ?? "null")}/default`;
})(setDefault || (exports.setDefault = setDefault = {}));
//# sourceMappingURL=index.js.map