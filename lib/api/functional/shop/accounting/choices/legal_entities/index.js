"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.legalEntities = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function legalEntities(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...legalEntities.METADATA,
        template: legalEntities.METADATA.path,
        path: legalEntities.path(),
    });
}
exports.legalEntities = legalEntities;
(function (legalEntities) {
    legalEntities.METADATA = {
        method: "GET",
        path: "/shop/accounting/choices/legal-entities",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    legalEntities.path = () => "/shop/accounting/choices/legal-entities";
})(legalEntities || (exports.legalEntities = legalEntities = {}));
//# sourceMappingURL=index.js.map