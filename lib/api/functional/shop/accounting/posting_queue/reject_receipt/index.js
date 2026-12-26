"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectReceipt = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectReceipt(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectReceipt.METADATA,
        template: rejectReceipt.METADATA.path,
        path: rejectReceipt.path(id, query),
    }, data);
}
exports.rejectReceipt = rejectReceipt;
(function (rejectReceipt) {
    rejectReceipt.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/reject-receipt",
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
    rejectReceipt.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/reject-receipt`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectReceipt || (exports.rejectReceipt = rejectReceipt = {}));
//# sourceMappingURL=index.js.map