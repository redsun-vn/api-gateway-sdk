"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.open = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function open(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...open.METADATA,
        template: open.METADATA.path,
        path: open.path(id, query),
    });
}
exports.open = open;
(function (open) {
    open.METADATA = {
        method: "GET",
        path: "/shop/accounting/bank-statements/:id/original-file",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    open.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/bank-statements/${encodeURIComponent(id?.toString() ?? "null")}/original-file`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(open || (exports.open = open = {}));
//# sourceMappingURL=index.js.map