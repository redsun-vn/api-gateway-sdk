"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectReopen = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectReopen(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectReopen.METADATA,
        template: rejectReopen.METADATA.path,
        path: rejectReopen.path(id, query),
    }, data);
}
exports.rejectReopen = rejectReopen;
(function (rejectReopen) {
    rejectReopen.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/reject-reopen",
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
    rejectReopen.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/reject-reopen`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectReopen || (exports.rejectReopen = rejectReopen = {}));
//# sourceMappingURL=index.js.map