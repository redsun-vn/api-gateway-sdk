"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enter = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function enter(connection, id, childId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...enter.METADATA,
        template: enter.METADATA.path,
        path: enter.path(id, childId),
    }, body);
}
exports.enter = enter;
(function (enter) {
    enter.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/ad-campaigns/:childId/manual-spend",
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
    enter.path = (id, childId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/ad-campaigns/${encodeURIComponent(childId?.toString() ?? "null")}/manual-spend`;
})(enter || (exports.enter = enter = {}));
//# sourceMappingURL=index.js.map