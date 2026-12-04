"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.webhookOf = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function webhookOf(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...webhookOf.METADATA,
        template: webhookOf.METADATA.path,
        path: webhookOf.path(id),
    });
}
exports.webhookOf = webhookOf;
(function (webhookOf) {
    webhookOf.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/webhook",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    webhookOf.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/webhook`;
})(webhookOf || (exports.webhookOf = webhookOf = {}));
//# sourceMappingURL=index.js.map