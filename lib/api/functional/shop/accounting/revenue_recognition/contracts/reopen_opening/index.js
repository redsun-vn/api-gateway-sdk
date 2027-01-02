"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.reopenOpening = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function reopenOpening(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...reopenOpening.METADATA,
        template: reopenOpening.METADATA.path,
        path: reopenOpening.path(id, query),
    }, data);
}
exports.reopenOpening = reopenOpening;
(function (reopenOpening) {
    reopenOpening.METADATA = {
        method: "PUT",
        path: "/shop/accounting/revenue-recognition/contracts/:id/reopen-opening",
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
    reopenOpening.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/revenue-recognition/contracts/${encodeURIComponent(id?.toString() ?? "null")}/reopen-opening`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reopenOpening || (exports.reopenOpening = reopenOpening = {}));
//# sourceMappingURL=index.js.map