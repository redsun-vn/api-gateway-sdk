"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.inDocument = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function inDocument(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...inDocument.METADATA,
        template: inDocument.METADATA.path,
        path: inDocument.path(id, query),
    });
}
exports.inDocument = inDocument;
(function (inDocument) {
    inDocument.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id/search",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    inDocument.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/search`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(inDocument || (exports.inDocument = inDocument = {}));
//# sourceMappingURL=index.js.map