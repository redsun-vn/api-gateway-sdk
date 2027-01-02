"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancel = exports.update = exports.create = exports.findOne = exports.findAll = exports.reject = exports.approve = exports.withdraw = exports.apply = exports.submit = exports.print = exports.edit_again = exports.prior_year = exports.restricted_cash = exports.notes = exports.reports = exports.tax_filing_file = exports.$export = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.$export = __importStar(require("./$export"));
exports.tax_filing_file = __importStar(require("./tax_filing_file"));
exports.reports = __importStar(require("./reports"));
exports.notes = __importStar(require("./notes"));
exports.restricted_cash = __importStar(require("./restricted_cash"));
exports.prior_year = __importStar(require("./prior_year"));
exports.edit_again = __importStar(require("./edit_again"));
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
        path: "/shop/accounting/financial-statements/print",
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
        const location = "/shop/accounting/financial-statements/print";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(print || (exports.print = print = {}));
async function submit(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...submit.METADATA,
        template: submit.METADATA.path,
        path: submit.path(id, query),
    }, data);
}
exports.submit = submit;
(function (submit) {
    submit.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/submit",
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
    submit.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/submit`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(submit || (exports.submit = submit = {}));
async function apply(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...apply.METADATA,
        template: apply.METADATA.path,
        path: apply.path(id, query),
    }, data);
}
exports.apply = apply;
(function (apply) {
    apply.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/apply",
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
    apply.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/apply`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(apply || (exports.apply = apply = {}));
async function withdraw(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...withdraw.METADATA,
        template: withdraw.METADATA.path,
        path: withdraw.path(id, query),
    }, data);
}
exports.withdraw = withdraw;
(function (withdraw) {
    withdraw.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/withdraw",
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
    withdraw.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/withdraw`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withdraw || (exports.withdraw = withdraw = {}));
async function approve(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approve.METADATA,
        template: approve.METADATA.path,
        path: approve.path(id, query),
    }, data);
}
exports.approve = approve;
(function (approve) {
    approve.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/approve",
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
    approve.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approve || (exports.approve = approve = {}));
async function reject(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...reject.METADATA,
        template: reject.METADATA.path,
        path: reject.path(id, query),
    }, data);
}
exports.reject = reject;
(function (reject) {
    reject.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/reject",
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
    reject.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(reject || (exports.reject = reject = {}));
async function findAll(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findAll.METADATA,
        template: findAll.METADATA.path,
        path: findAll.path(query),
    });
}
exports.findAll = findAll;
(function (findAll) {
    findAll.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findAll.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/financial-statements";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findAll || (exports.findAll = findAll = {}));
async function findOne(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findOne.METADATA,
        template: findOne.METADATA.path,
        path: findOne.path(id, query),
    });
}
exports.findOne = findOne;
(function (findOne) {
    findOne.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findOne.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(findOne || (exports.findOne = findOne = {}));
async function create(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...create.METADATA,
        template: create.METADATA.path,
        path: create.path(query),
    }, data);
}
exports.create = create;
(function (create) {
    create.METADATA = {
        method: "POST",
        path: "/shop/accounting/financial-statements",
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
    create.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/financial-statements";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(create || (exports.create = create = {}));
async function update(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...update.METADATA,
        template: update.METADATA.path,
        path: update.path(id, query),
    }, data);
}
exports.update = update;
(function (update) {
    update.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id",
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
    update.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(update || (exports.update = update = {}));
async function cancel(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...cancel.METADATA,
        template: cancel.METADATA.path,
        path: cancel.path(id, query),
    }, data);
}
exports.cancel = cancel;
(function (cancel) {
    cancel.METADATA = {
        method: "DELETE",
        path: "/shop/accounting/financial-statements/:id",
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
    cancel.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(cancel || (exports.cancel = cancel = {}));
//# sourceMappingURL=index.js.map