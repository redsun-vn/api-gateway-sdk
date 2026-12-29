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
exports.apply = exports.cancel = exports.detail = exports.errors = exports.upload = exports.templates = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.templates = __importStar(require("./templates"));
async function upload(connection, { warehouse_id }) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...upload.METADATA,
        template: upload.METADATA.path,
        path: upload.path({ warehouse_id }),
    });
}
exports.upload = upload;
(function (upload) {
    upload.METADATA = {
        method: "POST",
        path: "/shop/manufacturing/data-imports",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    upload.path = ({ warehouse_id }) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries({ warehouse_id }))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/manufacturing/data-imports";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(upload || (exports.upload = upload = {}));
async function errors(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...errors.METADATA,
        template: errors.METADATA.path,
        path: errors.path(id),
    });
}
exports.errors = errors;
(function (errors) {
    errors.METADATA = {
        method: "GET",
        path: "/shop/manufacturing/data-imports/:id/errors",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    errors.path = (id) => `/shop/manufacturing/data-imports/${encodeURIComponent(id?.toString() ?? "null")}/errors`;
})(errors || (exports.errors = errors = {}));
async function detail(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...detail.METADATA,
        template: detail.METADATA.path,
        path: detail.path(id),
    });
}
exports.detail = detail;
(function (detail) {
    detail.METADATA = {
        method: "GET",
        path: "/shop/manufacturing/data-imports/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    detail.path = (id) => `/shop/manufacturing/data-imports/${encodeURIComponent(id?.toString() ?? "null")}`;
})(detail || (exports.detail = detail = {}));
async function cancel(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...cancel.METADATA,
        template: cancel.METADATA.path,
        path: cancel.path(id),
    });
}
exports.cancel = cancel;
(function (cancel) {
    cancel.METADATA = {
        method: "PUT",
        path: "/shop/manufacturing/data-imports/:id/cancel",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    cancel.path = (id) => `/shop/manufacturing/data-imports/${encodeURIComponent(id?.toString() ?? "null")}/cancel`;
})(cancel || (exports.cancel = cancel = {}));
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
        method: "PUT",
        path: "/shop/manufacturing/data-imports/:id/apply",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    apply.path = (id) => `/shop/manufacturing/data-imports/${encodeURIComponent(id?.toString() ?? "null")}/apply`;
})(apply || (exports.apply = apply = {}));
//# sourceMappingURL=index.js.map