"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.refundDeposit = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function refundDeposit(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...refundDeposit.METADATA,
        template: refundDeposit.METADATA.path,
        path: refundDeposit.path(id, query),
    }, data);
}
exports.refundDeposit = refundDeposit;
(function (refundDeposit) {
    refundDeposit.METADATA = {
        method: "POST",
        path: "/shop/accounting/posting-queue/:id/deposit-refunds",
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
    refundDeposit.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/deposit-refunds`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(refundDeposit || (exports.refundDeposit = refundDeposit = {}));
//# sourceMappingURL=index.js.map