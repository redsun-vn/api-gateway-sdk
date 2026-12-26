"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectClose = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectClose(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectClose.METADATA,
        template: rejectClose.METADATA.path,
        path: rejectClose.path(id, query),
    }, data);
}
exports.rejectClose = rejectClose;
(function (rejectClose) {
    rejectClose.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/close/reject",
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
    rejectClose.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/close/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectClose || (exports.rejectClose = rejectClose = {}));
//# sourceMappingURL=index.js.map