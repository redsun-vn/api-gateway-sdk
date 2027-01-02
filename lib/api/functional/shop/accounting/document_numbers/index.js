"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.gaps = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function gaps(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...gaps.METADATA,
        template: gaps.METADATA.path,
        path: gaps.path(query),
    });
}
exports.gaps = gaps;
(function (gaps) {
    gaps.METADATA = {
        method: "GET",
        path: "/shop/accounting/document-numbers/gaps",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    gaps.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/document-numbers/gaps";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(gaps || (exports.gaps = gaps = {}));
//# sourceMappingURL=index.js.map