"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.completeHandover = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function completeHandover(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...completeHandover.METADATA,
        template: completeHandover.METADATA.path,
        path: completeHandover.path(id, query),
    }, data);
}
exports.completeHandover = completeHandover;
(function (completeHandover) {
    completeHandover.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/complete-handover",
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
    completeHandover.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/complete-handover`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(completeHandover || (exports.completeHandover = completeHandover = {}));
//# sourceMappingURL=index.js.map