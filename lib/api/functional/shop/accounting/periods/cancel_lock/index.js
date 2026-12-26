"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelLock = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function cancelLock(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...cancelLock.METADATA,
        template: cancelLock.METADATA.path,
        path: cancelLock.path(id, query),
    }, data);
}
exports.cancelLock = cancelLock;
(function (cancelLock) {
    cancelLock.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/cancel-lock",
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
    cancelLock.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/cancel-lock`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(cancelLock || (exports.cancelLock = cancelLock = {}));
//# sourceMappingURL=index.js.map