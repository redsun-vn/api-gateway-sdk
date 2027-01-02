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
exports.unacknowledge = exports.acknowledge = exports.retry = exports.detail = exports.list = exports.close = exports.source_scopes = exports.verification_report = exports.attachments = exports.deposit_refunds = exports.decide_excess = exports.accept_receipt = exports.verify_source = exports.confirm_variance = exports.reject_receipt = exports.complete_handover = exports.cancelled_card = exports.deferred_opening = exports.choose_opening_debt = exports.choose_account = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.choose_account = __importStar(require("./choose_account"));
exports.choose_opening_debt = __importStar(require("./choose_opening_debt"));
exports.deferred_opening = __importStar(require("./deferred_opening"));
exports.cancelled_card = __importStar(require("./cancelled_card"));
exports.complete_handover = __importStar(require("./complete_handover"));
exports.reject_receipt = __importStar(require("./reject_receipt"));
exports.confirm_variance = __importStar(require("./confirm_variance"));
exports.verify_source = __importStar(require("./verify_source"));
exports.accept_receipt = __importStar(require("./accept_receipt"));
exports.decide_excess = __importStar(require("./decide_excess"));
exports.deposit_refunds = __importStar(require("./deposit_refunds"));
exports.attachments = __importStar(require("./attachments"));
exports.verification_report = __importStar(require("./verification_report"));
exports.source_scopes = __importStar(require("./source_scopes"));
exports.close = __importStar(require("./close"));
async function list(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...list.METADATA,
        template: list.METADATA.path,
        path: list.path(query),
    });
}
exports.list = list;
(function (list) {
    list.METADATA = {
        method: "GET",
        path: "/shop/accounting/posting-queue",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    list.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/posting-queue";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function detail(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...detail.METADATA,
        template: detail.METADATA.path,
        path: detail.path(id, query),
    });
}
exports.detail = detail;
(function (detail) {
    detail.METADATA = {
        method: "GET",
        path: "/shop/accounting/posting-queue/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    detail.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(detail || (exports.detail = detail = {}));
async function retry(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...retry.METADATA,
        template: retry.METADATA.path,
        path: retry.path(id, query),
    }, data);
}
exports.retry = retry;
(function (retry) {
    retry.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/retry",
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
    retry.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/retry`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(retry || (exports.retry = retry = {}));
async function acknowledge(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...acknowledge.METADATA,
        template: acknowledge.METADATA.path,
        path: acknowledge.path(id, query),
    }, data);
}
exports.acknowledge = acknowledge;
(function (acknowledge) {
    acknowledge.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/acknowledge",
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
    acknowledge.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/acknowledge`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(acknowledge || (exports.acknowledge = acknowledge = {}));
async function unacknowledge(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...unacknowledge.METADATA,
        template: unacknowledge.METADATA.path,
        path: unacknowledge.path(id, query),
    }, data);
}
exports.unacknowledge = unacknowledge;
(function (unacknowledge) {
    unacknowledge.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/unacknowledge",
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
    unacknowledge.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/unacknowledge`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(unacknowledge || (exports.unacknowledge = unacknowledge = {}));
//# sourceMappingURL=index.js.map