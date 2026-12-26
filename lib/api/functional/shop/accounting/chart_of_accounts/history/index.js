"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.history = exports.historyOfAll = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function historyOfAll(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...historyOfAll.METADATA,
        template: historyOfAll.METADATA.path,
        path: historyOfAll.path(query),
    });
}
exports.historyOfAll = historyOfAll;
(function (historyOfAll) {
    historyOfAll.METADATA = {
        method: "GET",
        path: "/shop/accounting/chart-of-accounts/history",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    historyOfAll.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/chart-of-accounts/history";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(historyOfAll || (exports.historyOfAll = historyOfAll = {}));
async function history(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...history.METADATA,
        template: history.METADATA.path,
        path: history.path(id, query),
    });
}
exports.history = history;
(function (history) {
    history.METADATA = {
        method: "GET",
        path: "/shop/accounting/chart-of-accounts/:id/history",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    history.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/chart-of-accounts/${encodeURIComponent(id?.toString() ?? "null")}/history`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(history || (exports.history = history = {}));
//# sourceMappingURL=index.js.map