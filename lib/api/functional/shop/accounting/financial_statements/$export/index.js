"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportSet = exports.exportPeriod = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function exportPeriod(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...exportPeriod.METADATA,
        template: exportPeriod.METADATA.path,
        path: exportPeriod.path(query),
    });
}
exports.exportPeriod = exportPeriod;
(function (exportPeriod) {
    exportPeriod.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    exportPeriod.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/financial-statements/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(exportPeriod || (exports.exportPeriod = exportPeriod = {}));
async function exportSet(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...exportSet.METADATA,
        template: exportSet.METADATA.path,
        path: exportSet.path(id, query),
    });
}
exports.exportSet = exportSet;
(function (exportSet) {
    exportSet.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/:id/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    exportSet.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/export`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(exportSet || (exports.exportSet = exportSet = {}));
//# sourceMappingURL=index.js.map