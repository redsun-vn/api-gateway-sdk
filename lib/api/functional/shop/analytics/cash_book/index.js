"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cashBook = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function cashBook(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...cashBook.METADATA,
        template: cashBook.METADATA.path,
        path: cashBook.path(query),
    });
}
exports.cashBook = cashBook;
(function (cashBook) {
    cashBook.METADATA = {
        method: "GET",
        path: "/shop/analytics/cash-book",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    cashBook.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/analytics/cash-book";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(cashBook || (exports.cashBook = cashBook = {}));
//# sourceMappingURL=index.js.map