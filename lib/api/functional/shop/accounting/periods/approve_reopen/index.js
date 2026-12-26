"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveReopen = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveReopen(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveReopen.METADATA,
        template: approveReopen.METADATA.path,
        path: approveReopen.path(id, query),
    }, data);
}
exports.approveReopen = approveReopen;
(function (approveReopen) {
    approveReopen.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/approve-reopen",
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
    approveReopen.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/approve-reopen`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveReopen || (exports.approveReopen = approveReopen = {}));
//# sourceMappingURL=index.js.map