"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.start = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function start(connection, bookCode, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...start.METADATA,
        template: start.METADATA.path,
        path: start.path(bookCode, query),
    });
}
exports.start = start;
(function (start) {
    start.METADATA = {
        method: "POST",
        path: "/shop/accounting/ledger-books/:bookCode/exports",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    start.path = (bookCode, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/ledger-books/${encodeURIComponent(bookCode?.toString() ?? "null")}/exports`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(start || (exports.start = start = {}));
//# sourceMappingURL=index.js.map