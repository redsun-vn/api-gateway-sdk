"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.exportOne = exports.exportList = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function exportList(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...exportList.METADATA,
        template: exportList.METADATA.path,
        path: exportList.path(query),
    });
}
exports.exportList = exportList;
(function (exportList) {
    exportList.METADATA = {
        method: "GET",
        path: "/shop/accounting/budgets/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    exportList.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budgets/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(exportList || (exports.exportList = exportList = {}));
async function exportOne(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...exportOne.METADATA,
        template: exportOne.METADATA.path,
        path: exportOne.path(id, query),
    });
}
exports.exportOne = exportOne;
(function (exportOne) {
    exportOne.METADATA = {
        method: "GET",
        path: "/shop/accounting/budgets/:id/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    exportOne.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/budgets/${encodeURIComponent(id?.toString() ?? "null")}/export`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(exportOne || (exports.exportOne = exportOne = {}));
//# sourceMappingURL=index.js.map