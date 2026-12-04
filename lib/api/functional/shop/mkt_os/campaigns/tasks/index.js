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
exports.createTask = exports.listTasks = exports.status = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.status = __importStar(require("./status"));
async function listTasks(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listTasks.METADATA,
        template: listTasks.METADATA.path,
        path: listTasks.path(id, query),
    });
}
exports.listTasks = listTasks;
(function (listTasks) {
    listTasks.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/tasks",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listTasks.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(listTasks || (exports.listTasks = listTasks = {}));
async function createTask(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createTask.METADATA,
        template: createTask.METADATA.path,
        path: createTask.path(id),
    }, body);
}
exports.createTask = createTask;
(function (createTask) {
    createTask.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/tasks",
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
    createTask.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks`;
})(createTask || (exports.createTask = createTask = {}));
//# sourceMappingURL=index.js.map