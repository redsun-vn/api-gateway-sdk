"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectOverwrite = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectOverwrite(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectOverwrite.METADATA,
        template: rejectOverwrite.METADATA.path,
        path: rejectOverwrite.path(id, query),
    }, data);
}
exports.rejectOverwrite = rejectOverwrite;
(function (rejectOverwrite) {
    rejectOverwrite.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-maintenance/balance-checks/:id/reject",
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
    rejectOverwrite.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-maintenance/balance-checks/${encodeURIComponent(id?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectOverwrite || (exports.rejectOverwrite = rejectOverwrite = {}));
//# sourceMappingURL=index.js.map