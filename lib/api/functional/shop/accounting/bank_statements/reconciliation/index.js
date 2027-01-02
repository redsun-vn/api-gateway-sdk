"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.print = exports.reconciliation = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function reconciliation(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...reconciliation.METADATA,
        template: reconciliation.METADATA.path,
        path: reconciliation.path(query),
    });
}
exports.reconciliation = reconciliation;
(function (reconciliation) {
    reconciliation.METADATA = {
        method: "GET",
        path: "/shop/accounting/bank-statements/reconciliation",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    reconciliation.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/bank-statements/reconciliation";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reconciliation || (exports.reconciliation = reconciliation = {}));
async function print(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...print.METADATA,
        template: print.METADATA.path,
        path: print.path(query),
    });
}
exports.print = print;
(function (print) {
    print.METADATA = {
        method: "GET",
        path: "/shop/accounting/bank-statements/reconciliation/print",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    print.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/bank-statements/reconciliation/print";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(print || (exports.print = print = {}));
//# sourceMappingURL=index.js.map