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
exports.print = exports.$export = exports.items = exports.orders = exports.refresh = exports.find = exports.goods_in_transit = exports.uninvoiced_receipts = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.uninvoiced_receipts = __importStar(require("./uninvoiced_receipts"));
exports.goods_in_transit = __importStar(require("./goods_in_transit"));
async function find(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...find.METADATA,
        template: find.METADATA.path,
        path: find.path(query),
    });
}
exports.find = find;
(function (find) {
    find.METADATA = {
        method: "GET",
        path: "/shop/accounting/inventory-reconciliation",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    find.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/inventory-reconciliation";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(find || (exports.find = find = {}));
async function refresh(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...refresh.METADATA,
        template: refresh.METADATA.path,
        path: refresh.path(query),
    });
}
exports.refresh = refresh;
(function (refresh) {
    refresh.METADATA = {
        method: "PUT",
        path: "/shop/accounting/inventory-reconciliation/refresh",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    refresh.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/inventory-reconciliation/refresh";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(refresh || (exports.refresh = refresh = {}));
async function orders(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...orders.METADATA,
        template: orders.METADATA.path,
        path: orders.path(query),
    });
}
exports.orders = orders;
(function (orders) {
    orders.METADATA = {
        method: "GET",
        path: "/shop/accounting/inventory-reconciliation/orders",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    orders.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/inventory-reconciliation/orders";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(orders || (exports.orders = orders = {}));
async function items(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...items.METADATA,
        template: items.METADATA.path,
        path: items.path(query),
    });
}
exports.items = items;
(function (items) {
    items.METADATA = {
        method: "GET",
        path: "/shop/accounting/inventory-reconciliation/items",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    items.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/inventory-reconciliation/items";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(items || (exports.items = items = {}));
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
        path: "/shop/accounting/inventory-reconciliation/export",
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
        const location = "/shop/accounting/inventory-reconciliation/export";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($export || (exports.$export = $export = {}));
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
        path: "/shop/accounting/inventory-reconciliation/print",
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
        const location = "/shop/accounting/inventory-reconciliation/print";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(print || (exports.print = print = {}));
//# sourceMappingURL=index.js.map