"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdrawClose = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function withdrawClose(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdrawClose.METADATA,
        template: withdrawClose.METADATA.path,
        path: withdrawClose.path(id, query),
    });
}
exports.withdrawClose = withdrawClose;
(function (withdrawClose) {
    withdrawClose.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/close/withdraw",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdrawClose.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/close/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdrawClose || (exports.withdrawClose = withdrawClose = {}));
//# sourceMappingURL=index.js.map