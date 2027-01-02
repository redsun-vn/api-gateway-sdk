"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.unpostedDocuments = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function unpostedDocuments(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...unpostedDocuments.METADATA,
        template: unpostedDocuments.METADATA.path,
        path: unpostedDocuments.path(query),
    });
}
exports.unpostedDocuments = unpostedDocuments;
(function (unpostedDocuments) {
    unpostedDocuments.METADATA = {
        method: "GET",
        path: "/shop/accounting/ledger-state/unposted-documents",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    unpostedDocuments.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/ledger-state/unposted-documents";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(unpostedDocuments || (exports.unpostedDocuments = unpostedDocuments = {}));
//# sourceMappingURL=index.js.map