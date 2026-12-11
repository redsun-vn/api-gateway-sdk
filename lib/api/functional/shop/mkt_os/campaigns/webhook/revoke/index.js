"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.revokeWebhook = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function revokeWebhook(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...revokeWebhook.METADATA,
        template: revokeWebhook.METADATA.path,
        path: revokeWebhook.path(id),
    });
}
exports.revokeWebhook = revokeWebhook;
(function (revokeWebhook) {
    revokeWebhook.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/webhook/revoke",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    revokeWebhook.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/webhook/revoke`;
})(revokeWebhook || (exports.revokeWebhook = revokeWebhook = {}));
//# sourceMappingURL=index.js.map