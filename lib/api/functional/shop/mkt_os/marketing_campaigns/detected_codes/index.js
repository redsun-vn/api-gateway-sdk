"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.claim = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function claim(connection, codeId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...claim.METADATA,
        template: claim.METADATA.path,
        path: claim.path(codeId),
    }, body);
}
exports.claim = claim;
(function (claim) {
    claim.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/marketing-campaigns/detected-codes/:codeId/claim",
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
    claim.path = (codeId) => `/shop/mkt-os/marketing-campaigns/detected-codes/${encodeURIComponent(codeId?.toString() ?? "null")}/claim`;
})(claim || (exports.claim = claim = {}));
//# sourceMappingURL=index.js.map