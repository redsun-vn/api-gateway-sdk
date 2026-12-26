"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectLock = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectLock(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectLock.METADATA,
        template: rejectLock.METADATA.path,
        path: rejectLock.path(id, query),
    }, data);
}
exports.rejectLock = rejectLock;
(function (rejectLock) {
    rejectLock.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/reject-lock",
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
    rejectLock.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/reject-lock`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectLock || (exports.rejectLock = rejectLock = {}));
//# sourceMappingURL=index.js.map