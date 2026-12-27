"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeMany = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function removeMany(connection, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...removeMany.METADATA,
        template: removeMany.METADATA.path,
        path: removeMany.path(),
    }, data);
}
exports.removeMany = removeMany;
(function (removeMany) {
    removeMany.METADATA = {
        method: "POST",
        path: "/shop/accounting/cash-categories/delete",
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
    removeMany.path = () => "/shop/accounting/cash-categories/delete";
})(removeMany || (exports.removeMany = removeMany = {}));
//# sourceMappingURL=index.js.map