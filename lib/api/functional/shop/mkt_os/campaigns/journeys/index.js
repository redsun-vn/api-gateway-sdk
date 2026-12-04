"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.detachJourney = exports.attachJourney = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function attachJourney(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...attachJourney.METADATA,
        template: attachJourney.METADATA.path,
        path: attachJourney.path(id),
    }, body);
}
exports.attachJourney = attachJourney;
(function (attachJourney) {
    attachJourney.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/journeys",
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
    attachJourney.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/journeys`;
})(attachJourney || (exports.attachJourney = attachJourney = {}));
async function detachJourney(connection, id, runId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...detachJourney.METADATA,
        template: detachJourney.METADATA.path,
        path: detachJourney.path(id, runId),
    });
}
exports.detachJourney = detachJourney;
(function (detachJourney) {
    detachJourney.METADATA = {
        method: "DELETE",
        path: "/shop/mkt-os/campaigns/:id/journeys/:runId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    detachJourney.path = (id, runId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/journeys/${encodeURIComponent(runId?.toString() ?? "null")}`;
})(detachJourney || (exports.detachJourney = detachJourney = {}));
//# sourceMappingURL=index.js.map