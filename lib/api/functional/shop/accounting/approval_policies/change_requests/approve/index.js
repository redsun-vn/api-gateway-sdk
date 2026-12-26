"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveChange = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveChange(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveChange.METADATA,
        template: approveChange.METADATA.path,
        path: approveChange.path(id, query),
    }, data);
}
exports.approveChange = approveChange;
(function (approveChange) {
    approveChange.METADATA = {
        method: "PUT",
        path: "/shop/accounting/approval-policies/change-requests/:id/approve",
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
    approveChange.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/approval-policies/change-requests/${encodeURIComponent(id?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveChange || (exports.approveChange = approveChange = {}));
//# sourceMappingURL=index.js.map