"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removePeriod = exports.addPeriod = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function addPeriod(connection, id, input) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...addPeriod.METADATA,
        template: addPeriod.METADATA.path,
        path: addPeriod.path(id),
    }, input);
}
exports.addPeriod = addPeriod;
(function (addPeriod) {
    addPeriod.METADATA = {
        method: "POST",
        path: "/shop/taxes/:id/periods",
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
    addPeriod.path = (id) => `/shop/taxes/${encodeURIComponent(id?.toString() ?? "null")}/periods`;
})(addPeriod || (exports.addPeriod = addPeriod = {}));
async function removePeriod(connection, id, periodId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...removePeriod.METADATA,
        template: removePeriod.METADATA.path,
        path: removePeriod.path(id, periodId),
    });
}
exports.removePeriod = removePeriod;
(function (removePeriod) {
    removePeriod.METADATA = {
        method: "DELETE",
        path: "/shop/taxes/:id/periods/:periodId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    removePeriod.path = (id, periodId) => `/shop/taxes/${encodeURIComponent(id?.toString() ?? "null")}/periods/${encodeURIComponent(periodId?.toString() ?? "null")}`;
})(removePeriod || (exports.removePeriod = removePeriod = {}));
//# sourceMappingURL=index.js.map