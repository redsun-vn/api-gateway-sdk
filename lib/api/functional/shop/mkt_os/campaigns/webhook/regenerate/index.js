"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.regenerateWebhook = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function regenerateWebhook(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...regenerateWebhook.METADATA,
        template: regenerateWebhook.METADATA.path,
        path: regenerateWebhook.path(id),
    });
}
exports.regenerateWebhook = regenerateWebhook;
(function (regenerateWebhook) {
    regenerateWebhook.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/webhook/regenerate",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    regenerateWebhook.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/webhook/regenerate`;
})(regenerateWebhook || (exports.regenerateWebhook = regenerateWebhook = {}));
//# sourceMappingURL=index.js.map