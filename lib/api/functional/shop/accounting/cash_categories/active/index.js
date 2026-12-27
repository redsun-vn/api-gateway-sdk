"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setActive = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function setActive(connection, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...setActive.METADATA,
        template: setActive.METADATA.path,
        path: setActive.path(),
    }, data);
}
exports.setActive = setActive;
(function (setActive) {
    setActive.METADATA = {
        method: "PUT",
        path: "/shop/accounting/cash-categories/active",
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
    setActive.path = () => "/shop/accounting/cash-categories/active";
})(setActive || (exports.setActive = setActive = {}));
//# sourceMappingURL=index.js.map