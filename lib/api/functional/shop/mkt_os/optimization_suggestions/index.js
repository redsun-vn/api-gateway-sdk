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
exports.dismiss = exports.apply = exports.list = exports.edit_draft = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.edit_draft = __importStar(require("./edit_draft"));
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
        path: "/shop/mkt-os/optimization-suggestions",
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
        const location = "/shop/mkt-os/optimization-suggestions";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function apply(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...apply.METADATA,
        template: apply.METADATA.path,
        path: apply.path(id),
    });
}
exports.apply = apply;
(function (apply) {
    apply.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/optimization-suggestions/:id/apply",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    apply.path = (id) => `/shop/mkt-os/optimization-suggestions/${encodeURIComponent(id?.toString() ?? "null")}/apply`;
})(apply || (exports.apply = apply = {}));
async function dismiss(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...dismiss.METADATA,
        template: dismiss.METADATA.path,
        path: dismiss.path(id),
    });
}
exports.dismiss = dismiss;
(function (dismiss) {
    dismiss.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/optimization-suggestions/:id/dismiss",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    dismiss.path = (id) => `/shop/mkt-os/optimization-suggestions/${encodeURIComponent(id?.toString() ?? "null")}/dismiss`;
})(dismiss || (exports.dismiss = dismiss = {}));
//# sourceMappingURL=index.js.map