"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renameCode = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function renameCode(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...renameCode.METADATA,
        template: renameCode.METADATA.path,
        path: renameCode.path(id),
    }, body);
}
exports.renameCode = renameCode;
(function (renameCode) {
    renameCode.METADATA = {
        method: "PUT",
        path: "/shop/mkt-os/campaigns/:id/code",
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
    renameCode.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/code`;
})(renameCode || (exports.renameCode = renameCode = {}));
//# sourceMappingURL=index.js.map