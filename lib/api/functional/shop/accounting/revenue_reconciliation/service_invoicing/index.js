"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveServiceInvoicing = exports.findServiceInvoicing = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findServiceInvoicing(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findServiceInvoicing.METADATA,
        template: findServiceInvoicing.METADATA.path,
        path: findServiceInvoicing.path(query),
    });
}
exports.findServiceInvoicing = findServiceInvoicing;
(function (findServiceInvoicing) {
    findServiceInvoicing.METADATA = {
        method: "GET",
        path: "/shop/accounting/revenue-reconciliation/service-invoicing",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findServiceInvoicing.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/revenue-reconciliation/service-invoicing";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findServiceInvoicing || (exports.findServiceInvoicing = findServiceInvoicing = {}));
async function saveServiceInvoicing(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveServiceInvoicing.METADATA,
        template: saveServiceInvoicing.METADATA.path,
        path: saveServiceInvoicing.path(query),
    }, data);
}
exports.saveServiceInvoicing = saveServiceInvoicing;
(function (saveServiceInvoicing) {
    saveServiceInvoicing.METADATA = {
        method: "PUT",
        path: "/shop/accounting/revenue-reconciliation/service-invoicing",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    saveServiceInvoicing.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/revenue-reconciliation/service-invoicing";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveServiceInvoicing || (exports.saveServiceInvoicing = saveServiceInvoicing = {}));
//# sourceMappingURL=index.js.map