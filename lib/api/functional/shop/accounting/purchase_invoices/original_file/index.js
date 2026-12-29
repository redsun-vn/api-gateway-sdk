"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.originalFile = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function originalFile(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...originalFile.METADATA,
        template: originalFile.METADATA.path,
        path: originalFile.path(id, query),
    });
}
exports.originalFile = originalFile;
(function (originalFile) {
    originalFile.METADATA = {
        method: "GET",
        path: "/shop/accounting/purchase-invoices/:id/original-file",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    originalFile.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/purchase-invoices/${encodeURIComponent(id?.toString() ?? "null")}/original-file`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(originalFile || (exports.originalFile = originalFile = {}));
//# sourceMappingURL=index.js.map