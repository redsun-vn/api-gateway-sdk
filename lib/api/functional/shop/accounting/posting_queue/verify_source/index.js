"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.verifySource = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function verifySource(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...verifySource.METADATA,
        template: verifySource.METADATA.path,
        path: verifySource.path(id, query),
    }, data);
}
exports.verifySource = verifySource;
(function (verifySource) {
    verifySource.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/verify-source",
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
    verifySource.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/verify-source`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(verifySource || (exports.verifySource = verifySource = {}));
//# sourceMappingURL=index.js.map