"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.acceptReceipt = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function acceptReceipt(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...acceptReceipt.METADATA,
        template: acceptReceipt.METADATA.path,
        path: acceptReceipt.path(id, query),
    }, data);
}
exports.acceptReceipt = acceptReceipt;
(function (acceptReceipt) {
    acceptReceipt.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/accept-receipt",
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
    acceptReceipt.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/accept-receipt`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(acceptReceipt || (exports.acceptReceipt = acceptReceipt = {}));
//# sourceMappingURL=index.js.map