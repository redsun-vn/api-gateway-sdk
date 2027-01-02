"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportXml = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function exportXml(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...exportXml.METADATA,
        template: exportXml.METADATA.path,
        path: exportXml.path(id, query),
    });
}
exports.exportXml = exportXml;
(function (exportXml) {
    exportXml.METADATA = {
        method: "GET",
        path: "/shop/accounting/tax-declarations/:id/export-xml",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    exportXml.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/tax-declarations/${encodeURIComponent(id?.toString() ?? "null")}/export-xml`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(exportXml || (exports.exportXml = exportXml = {}));
//# sourceMappingURL=index.js.map