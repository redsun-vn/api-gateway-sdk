"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdrawReopen = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function withdrawReopen(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdrawReopen.METADATA,
        template: withdrawReopen.METADATA.path,
        path: withdrawReopen.path(id, query),
    });
}
exports.withdrawReopen = withdrawReopen;
(function (withdrawReopen) {
    withdrawReopen.METADATA = {
        method: "PUT",
        path: "/shop/accounting/periods/:id/withdraw-reopen",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdrawReopen.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/periods/${encodeURIComponent(id?.toString() ?? "null")}/withdraw-reopen`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdrawReopen || (exports.withdrawReopen = withdrawReopen = {}));
//# sourceMappingURL=index.js.map