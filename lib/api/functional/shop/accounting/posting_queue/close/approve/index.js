"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveClose = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveClose(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveClose.METADATA,
        template: approveClose.METADATA.path,
        path: approveClose.path(id, query),
    }, data);
}
exports.approveClose = approveClose;
(function (approveClose) {
    approveClose.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/close/approve",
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
    approveClose.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/close/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveClose || (exports.approveClose = approveClose = {}));
//# sourceMappingURL=index.js.map