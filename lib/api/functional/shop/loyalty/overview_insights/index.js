"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.get = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function get(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...get.METADATA,
        template: get.METADATA.path,
        path: get.path(),
    });
}
exports.get = get;
(function (get) {
    get.METADATA = {
        method: "GET",
        path: "/shop/loyalty/overview-insights",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    get.path = () => "/shop/loyalty/overview-insights";
})(get || (exports.get = get = {}));
//# sourceMappingURL=index.js.map