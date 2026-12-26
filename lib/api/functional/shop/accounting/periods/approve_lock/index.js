"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveLock = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveLock(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveLock.METADATA,
        template: approveLock.METADATA.path,
        path: approveLock.path(id, query),
    }, data);
}
exports.approveLock = approveLock;
(function (approveLock) {
    approveLock.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/approve-lock",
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
    approveLock.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/approve-lock`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveLock || (exports.approveLock = approveLock = {}));
//# sourceMappingURL=index.js.map