"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdraw = exports.reject = exports.approve = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approve(connection, id, changeId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approve.METADATA,
        template: approve.METADATA.path,
        path: approve.path(id, changeId, query),
    }, data);
}
exports.approve = approve;
(function (approve) {
    approve.METADATA = {
        method: "PUT",
        path: "/shop/accounting/money-sources/:id/keeper-changes/:changeId/approve",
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
    approve.path = (id, changeId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/money-sources/${encodeURIComponent(id?.toString() ?? "null")}/keeper-changes/${encodeURIComponent(changeId?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approve || (exports.approve = approve = {}));
async function reject(connection, id, changeId, query, { reason }) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...reject.METADATA,
        template: reject.METADATA.path,
        path: reject.path(id, changeId, query),
    }, { reason });
}
exports.reject = reject;
(function (reject) {
    reject.METADATA = {
        method: "PUT",
        path: "/shop/accounting/money-sources/:id/keeper-changes/:changeId/reject",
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
    reject.path = (id, changeId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/money-sources/${encodeURIComponent(id?.toString() ?? "null")}/keeper-changes/${encodeURIComponent(changeId?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reject || (exports.reject = reject = {}));
async function withdraw(connection, id, changeId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdraw.METADATA,
        template: withdraw.METADATA.path,
        path: withdraw.path(id, changeId, query),
    });
}
exports.withdraw = withdraw;
(function (withdraw) {
    withdraw.METADATA = {
        method: "PUT",
        path: "/shop/accounting/money-sources/:id/keeper-changes/:changeId/withdraw",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdraw.path = (id, changeId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/money-sources/${encodeURIComponent(id?.toString() ?? "null")}/keeper-changes/${encodeURIComponent(changeId?.toString() ?? "null")}/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdraw || (exports.withdraw = withdraw = {}));
//# sourceMappingURL=index.js.map