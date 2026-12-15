"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.save = exports.getForOccurrence = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function getForOccurrence(connection, occurrenceId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...getForOccurrence.METADATA,
        template: getForOccurrence.METADATA.path,
        path: getForOccurrence.path(occurrenceId),
    });
}
exports.getForOccurrence = getForOccurrence;
(function (getForOccurrence) {
    getForOccurrence.METADATA = {
        method: "GET",
        path: "/shop/workspace/meeting-occurrences/:occurrenceId/minutes",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    getForOccurrence.path = (occurrenceId) => `/shop/workspace/meeting-occurrences/${encodeURIComponent(occurrenceId?.toString() ?? "null")}/minutes`;
})(getForOccurrence || (exports.getForOccurrence = getForOccurrence = {}));
async function save(connection, occurrenceId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...save.METADATA,
        template: save.METADATA.path,
        path: save.path(occurrenceId),
    }, body);
}
exports.save = save;
(function (save) {
    save.METADATA = {
        method: "PUT",
        path: "/shop/workspace/meeting-occurrences/:occurrenceId/minutes",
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
    save.path = (occurrenceId) => `/shop/workspace/meeting-occurrences/${encodeURIComponent(occurrenceId?.toString() ?? "null")}/minutes`;
})(save || (exports.save = save = {}));
//# sourceMappingURL=index.js.map