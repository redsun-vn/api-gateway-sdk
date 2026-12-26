"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmVariance = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirmVariance(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmVariance.METADATA,
        template: confirmVariance.METADATA.path,
        path: confirmVariance.path(id, query),
    }, data);
}
exports.confirmVariance = confirmVariance;
(function (confirmVariance) {
    confirmVariance.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/confirm-variance",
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
    confirmVariance.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/confirm-variance`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmVariance || (exports.confirmVariance = confirmVariance = {}));
//# sourceMappingURL=index.js.map