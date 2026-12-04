"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.attachCode = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function attachCode(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...attachCode.METADATA,
        template: attachCode.METADATA.path,
        path: attachCode.path(id),
    }, body);
}
exports.attachCode = attachCode;
(function (attachCode) {
    attachCode.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/codes",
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
    attachCode.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/codes`;
})(attachCode || (exports.attachCode = attachCode = {}));
//# sourceMappingURL=index.js.map