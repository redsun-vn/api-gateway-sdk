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
exports.cancel = exports.execute = exports.reject = exports.approve = exports.withdraw = exports.submit = exports.remove = exports.update = exports.create = exports.detail = exports.print = exports.list = exports.$return = exports.prepaid_cards = exports.attachments = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.attachments = __importStar(require("./attachments"));
exports.prepaid_cards = __importStar(require("./prepaid_cards"));
exports.$return = __importStar(require("./$return"));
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
        path: "/shop/inventory/stock-destroys",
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
        const location = "/shop/inventory/stock-destroys";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function print(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...print.METADATA,
        template: print.METADATA.path,
        path: print.path(id),
    });
}
exports.print = print;
(function (print) {
    print.METADATA = {
        method: "GET",
        path: "/shop/inventory/stock-destroys/:id/print",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    print.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/print`;
})(print || (exports.print = print = {}));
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
        path: "/shop/inventory/stock-destroys/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    detail.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}`;
})(detail || (exports.detail = detail = {}));
async function create(connection, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...create.METADATA,
        template: create.METADATA.path,
        path: create.path(),
    }, data);
}
exports.create = create;
(function (create) {
    create.METADATA = {
        method: "POST",
        path: "/shop/inventory/stock-destroys",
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
    create.path = () => "/shop/inventory/stock-destroys";
})(create || (exports.create = create = {}));
async function update(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...update.METADATA,
        template: update.METADATA.path,
        path: update.path(id),
    }, data);
}
exports.update = update;
(function (update) {
    update.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id",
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
    update.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}`;
})(update || (exports.update = update = {}));
async function remove(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...remove.METADATA,
        template: remove.METADATA.path,
        path: remove.path(id),
    });
}
exports.remove = remove;
(function (remove) {
    remove.METADATA = {
        method: "DELETE",
        path: "/shop/inventory/stock-destroys/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    remove.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}`;
})(remove || (exports.remove = remove = {}));
async function submit(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...submit.METADATA,
        template: submit.METADATA.path,
        path: submit.path(id),
    }, data);
}
exports.submit = submit;
(function (submit) {
    submit.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/submit",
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
    submit.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/submit`;
})(submit || (exports.submit = submit = {}));
async function withdraw(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...withdraw.METADATA,
        template: withdraw.METADATA.path,
        path: withdraw.path(id),
    }, data);
}
exports.withdraw = withdraw;
(function (withdraw) {
    withdraw.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/withdraw",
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
    withdraw.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/withdraw`;
})(withdraw || (exports.withdraw = withdraw = {}));
async function approve(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approve.METADATA,
        template: approve.METADATA.path,
        path: approve.path(id),
    }, data);
}
exports.approve = approve;
(function (approve) {
    approve.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/approve",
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
    approve.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/approve`;
})(approve || (exports.approve = approve = {}));
async function reject(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...reject.METADATA,
        template: reject.METADATA.path,
        path: reject.path(id),
    }, data);
}
exports.reject = reject;
(function (reject) {
    reject.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/reject",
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
    reject.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/reject`;
})(reject || (exports.reject = reject = {}));
async function execute(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...execute.METADATA,
        template: execute.METADATA.path,
        path: execute.path(id),
    }, data);
}
exports.execute = execute;
(function (execute) {
    execute.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/execute",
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
    execute.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/execute`;
})(execute || (exports.execute = execute = {}));
async function cancel(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...cancel.METADATA,
        template: cancel.METADATA.path,
        path: cancel.path(id),
    }, data);
}
exports.cancel = cancel;
(function (cancel) {
    cancel.METADATA = {
        method: "PUT",
        path: "/shop/inventory/stock-destroys/:id/cancel",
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
    cancel.path = (id) => `/shop/inventory/stock-destroys/${encodeURIComponent(id?.toString() ?? "null")}/cancel`;
})(cancel || (exports.cancel = cancel = {}));
//# sourceMappingURL=index.js.map