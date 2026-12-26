"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectChange = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectChange(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectChange.METADATA,
        template: rejectChange.METADATA.path,
        path: rejectChange.path(id, query),
    }, data);
}
exports.rejectChange = rejectChange;
(function (rejectChange) {
    rejectChange.METADATA = {
        method: "PUT",
        path: "/shop/accounting/approval-policies/change-requests/:id/reject",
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
    rejectChange.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/approval-policies/change-requests/${encodeURIComponent(id?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectChange || (exports.rejectChange = rejectChange = {}));
//# sourceMappingURL=index.js.map