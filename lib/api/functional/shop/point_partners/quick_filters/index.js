"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.quickFilters = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function quickFilters(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...quickFilters.METADATA,
        template: quickFilters.METADATA.path,
        path: quickFilters.path(),
    });
}
exports.quickFilters = quickFilters;
(function (quickFilters) {
    quickFilters.METADATA = {
        method: "GET",
        path: "/shop/point-partners/quick-filters",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    quickFilters.path = () => "/shop/point-partners/quick-filters";
})(quickFilters || (exports.quickFilters = quickFilters = {}));
//# sourceMappingURL=index.js.map