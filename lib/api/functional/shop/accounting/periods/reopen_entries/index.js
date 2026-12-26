"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reopenEntries = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function reopenEntries(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...reopenEntries.METADATA,
        template: reopenEntries.METADATA.path,
        path: reopenEntries.path(id, query),
    });
}
exports.reopenEntries = reopenEntries;
(function (reopenEntries) {
    reopenEntries.METADATA = {
        method: "GET",
        path: "/shop/accounting/periods/:id/reopen-entries",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    reopenEntries.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/reopen-entries`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reopenEntries || (exports.reopenEntries = reopenEntries = {}));
//# sourceMappingURL=index.js.map