"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.revokeApproval = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function revokeApproval(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...revokeApproval.METADATA,
        template: revokeApproval.METADATA.path,
        path: revokeApproval.path(id),
    }, data);
}
exports.revokeApproval = revokeApproval;
(function (revokeApproval) {
    revokeApproval.METADATA = {
        method: "PUT",
        path: "/shop/hr/salary/calculations/:id/revoke-approval",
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
    revokeApproval.path = (id) => `/shop/hr/salary/calculations/${encodeURIComponent(id?.toString() ?? "null")}/revoke-approval`;
})(revokeApproval || (exports.revokeApproval = revokeApproval = {}));
//# sourceMappingURL=index.js.map