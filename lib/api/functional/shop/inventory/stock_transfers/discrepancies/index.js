"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createDiscrepancy = exports.discrepancies = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function discrepancies(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...discrepancies.METADATA,
        template: discrepancies.METADATA.path,
        path: discrepancies.path(id),
    });
}
exports.discrepancies = discrepancies;
(function (discrepancies) {
    discrepancies.METADATA = {
        method: "GET",
        path: "/shop/inventory/stock-transfers/:id/discrepancies",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    discrepancies.path = (id) => `/shop/inventory/stock-transfers/${encodeURIComponent(id?.toString() ?? "null")}/discrepancies`;
})(discrepancies || (exports.discrepancies = discrepancies = {}));
async function createDiscrepancy(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createDiscrepancy.METADATA,
        template: createDiscrepancy.METADATA.path,
        path: createDiscrepancy.path(id),
    }, data);
}
exports.createDiscrepancy = createDiscrepancy;
(function (createDiscrepancy) {
    createDiscrepancy.METADATA = {
        method: "POST",
        path: "/shop/inventory/stock-transfers/:id/discrepancies",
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
    createDiscrepancy.path = (id) => `/shop/inventory/stock-transfers/${encodeURIComponent(id?.toString() ?? "null")}/discrepancies`;
})(createDiscrepancy || (exports.createDiscrepancy = createDiscrepancy = {}));
//# sourceMappingURL=index.js.map