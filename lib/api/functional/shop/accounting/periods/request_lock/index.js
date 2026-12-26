"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestLock = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function requestLock(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...requestLock.METADATA,
        template: requestLock.METADATA.path,
        path: requestLock.path(id, query),
    }, data);
}
exports.requestLock = requestLock;
(function (requestLock) {
    requestLock.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/request-lock",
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
    requestLock.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/request-lock`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(requestLock || (exports.requestLock = requestLock = {}));
//# sourceMappingURL=index.js.map