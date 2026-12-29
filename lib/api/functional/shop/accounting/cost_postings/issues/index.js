"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.resolve = exports.issue = exports.$export = exports.issues = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function issues(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...issues.METADATA,
        template: issues.METADATA.path,
        path: issues.path(query),
    });
}
exports.issues = issues;
(function (issues) {
    issues.METADATA = {
        method: "GET",
        path: "/shop/accounting/cost-postings/issues",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    issues.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cost-postings/issues";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(issues || (exports.issues = issues = {}));
async function $export(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...$export.METADATA,
        template: $export.METADATA.path,
        path: $export.path(query),
    });
}
exports.$export = $export;
(function ($export) {
    $export.METADATA = {
        method: "GET",
        path: "/shop/accounting/cost-postings/issues/export",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    $export.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/cost-postings/issues/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
async function issue(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...issue.METADATA,
        template: issue.METADATA.path,
        path: issue.path(id, query),
    });
}
exports.issue = issue;
(function (issue) {
    issue.METADATA = {
        method: "GET",
        path: "/shop/accounting/cost-postings/issues/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    issue.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cost-postings/issues/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(issue || (exports.issue = issue = {}));
async function resolve(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...resolve.METADATA,
        template: resolve.METADATA.path,
        path: resolve.path(id, query),
    }, data);
}
exports.resolve = resolve;
(function (resolve) {
    resolve.METADATA = {
        method: "PUT",
        path: "/shop/accounting/cost-postings/issues/:id/resolve",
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
    resolve.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/cost-postings/issues/${encodeURIComponent(id?.toString() ?? "null")}/resolve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(resolve || (exports.resolve = resolve = {}));
//# sourceMappingURL=index.js.map