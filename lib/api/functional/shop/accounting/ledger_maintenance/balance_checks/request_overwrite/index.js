"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestOverwrite = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function requestOverwrite(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...requestOverwrite.METADATA,
        template: requestOverwrite.METADATA.path,
        path: requestOverwrite.path(id, query),
    }, data);
}
exports.requestOverwrite = requestOverwrite;
(function (requestOverwrite) {
    requestOverwrite.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-maintenance/balance-checks/:id/request-overwrite",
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
    requestOverwrite.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-maintenance/balance-checks/${encodeURIComponent(id?.toString() ?? "null")}/request-overwrite`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(requestOverwrite || (exports.requestOverwrite = requestOverwrite = {}));
//# sourceMappingURL=index.js.map