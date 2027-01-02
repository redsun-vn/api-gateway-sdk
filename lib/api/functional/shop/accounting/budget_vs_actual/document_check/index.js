"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkDocument = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function checkDocument(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...checkDocument.METADATA,
        template: checkDocument.METADATA.path,
        path: checkDocument.path(query),
    }, data);
}
exports.checkDocument = checkDocument;
(function (checkDocument) {
    checkDocument.METADATA = {
        method: "POST",
        path: "/shop/accounting/budget-vs-actual/document-check",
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
    checkDocument.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-vs-actual/document-check";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(checkDocument || (exports.checkDocument = checkDocument = {}));
//# sourceMappingURL=index.js.map