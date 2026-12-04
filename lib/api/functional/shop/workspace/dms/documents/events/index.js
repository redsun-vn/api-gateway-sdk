"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.documentEvents = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function documentEvents(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...documentEvents.METADATA,
        template: documentEvents.METADATA.path,
        path: documentEvents.path(id, query),
    });
}
exports.documentEvents = documentEvents;
(function (documentEvents) {
    documentEvents.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id/events",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    documentEvents.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/events`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(documentEvents || (exports.documentEvents = documentEvents = {}));
//# sourceMappingURL=index.js.map