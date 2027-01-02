"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withdraw = exports.reject = exports.approve = exports.request = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function request(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...request.METADATA,
        template: request.METADATA.path,
        path: request.path(id, query),
    }, data);
}
exports.request = request;
(function (request) {
    request.METADATA = {
        method: "POST",
        path: "/shop/accounting/prepaid-allocations/:id/reversal-requests",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    request.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/prepaid-allocations/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(request || (exports.request = request = {}));
async function approve(connection, id, request_id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approve.METADATA,
        template: approve.METADATA.path,
        path: approve.path(id, request_id, query),
    }, data);
}
exports.approve = approve;
(function (approve) {
    approve.METADATA = {
        method: "PUT",
        path: "/shop/accounting/prepaid-allocations/:id/reversal-requests/:requestId/approve",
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
    approve.path = (id, request_id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/prepaid-allocations/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests/${encodeURIComponent(request_id?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approve || (exports.approve = approve = {}));
async function reject(connection, id, request_id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...reject.METADATA,
        template: reject.METADATA.path,
        path: reject.path(id, request_id, query),
    }, data);
}
exports.reject = reject;
(function (reject) {
    reject.METADATA = {
        method: "PUT",
        path: "/shop/accounting/prepaid-allocations/:id/reversal-requests/:requestId/reject",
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
    reject.path = (id, request_id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/prepaid-allocations/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests/${encodeURIComponent(request_id?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reject || (exports.reject = reject = {}));
async function withdraw(connection, id, request_id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withdraw.METADATA,
        template: withdraw.METADATA.path,
        path: withdraw.path(id, request_id, query),
    });
}
exports.withdraw = withdraw;
(function (withdraw) {
    withdraw.METADATA = {
        method: "PUT",
        path: "/shop/accounting/prepaid-allocations/:id/reversal-requests/:requestId/withdraw",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withdraw.path = (id, request_id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/prepaid-allocations/${encodeURIComponent(id?.toString() ?? "null")}/reversal-requests/${encodeURIComponent(request_id?.toString() ?? "null")}/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdraw || (exports.withdraw = withdraw = {}));
//# sourceMappingURL=index.js.map