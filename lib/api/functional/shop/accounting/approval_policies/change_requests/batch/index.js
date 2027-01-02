"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestChanges = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function requestChanges(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...requestChanges.METADATA,
        template: requestChanges.METADATA.path,
        path: requestChanges.path(query),
    }, data);
}
exports.requestChanges = requestChanges;
(function (requestChanges) {
    requestChanges.METADATA = {
        method: "POST",
        path: "/shop/accounting/approval-policies/change-requests/batch",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    requestChanges.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/approval-policies/change-requests/batch";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(requestChanges || (exports.requestChanges = requestChanges = {}));
//# sourceMappingURL=index.js.map