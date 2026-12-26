"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestReopen = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function requestReopen(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...requestReopen.METADATA,
        template: requestReopen.METADATA.path,
        path: requestReopen.path(id, query),
    }, data);
}
exports.requestReopen = requestReopen;
(function (requestReopen) {
    requestReopen.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/request-reopen",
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
    requestReopen.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/request-reopen`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(requestReopen || (exports.requestReopen = requestReopen = {}));
//# sourceMappingURL=index.js.map