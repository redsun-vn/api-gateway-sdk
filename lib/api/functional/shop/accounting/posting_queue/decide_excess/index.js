"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.decideExcess = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function decideExcess(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...decideExcess.METADATA,
        template: decideExcess.METADATA.path,
        path: decideExcess.path(id, query),
    }, data);
}
exports.decideExcess = decideExcess;
(function (decideExcess) {
    decideExcess.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/decide-excess",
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
    decideExcess.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/decide-excess`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(decideExcess || (exports.decideExcess = decideExcess = {}));
//# sourceMappingURL=index.js.map