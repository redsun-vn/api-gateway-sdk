"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.byStaff = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function byStaff(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...byStaff.METADATA,
        template: byStaff.METADATA.path,
        path: byStaff.path(),
    });
}
exports.byStaff = byStaff;
(function (byStaff) {
    byStaff.METADATA = {
        method: "GET",
        path: "/shop/finance/tasks/by-staff",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    byStaff.path = () => "/shop/finance/tasks/by-staff";
})(byStaff || (exports.byStaff = byStaff = {}));
//# sourceMappingURL=index.js.map