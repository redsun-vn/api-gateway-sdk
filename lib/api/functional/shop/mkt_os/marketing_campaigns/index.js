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
exports.stop = exports.resume = exports.pause = exports.update = exports.detail = exports.list = exports.detected_codes = exports.results = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.results = __importStar(require("./results"));
exports.detected_codes = __importStar(require("./detected_codes"));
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
        path: "/shop/mkt-os/marketing-campaigns",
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
        const location = "/shop/mkt-os/marketing-campaigns";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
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
        path: "/shop/mkt-os/marketing-campaigns/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    detail.path = (id) => `/shop/mkt-os/marketing-campaigns/${encodeURIComponent(id?.toString() ?? "null")}`;
})(detail || (exports.detail = detail = {}));
async function update(connection, id, body) {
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
    }, body);
}
exports.update = update;
(function (update) {
    update.METADATA = {
        method: "PATCH",
        path: "/shop/mkt-os/marketing-campaigns/:id",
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
    update.path = (id) => `/shop/mkt-os/marketing-campaigns/${encodeURIComponent(id?.toString() ?? "null")}`;
})(update || (exports.update = update = {}));
async function pause(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...pause.METADATA,
        template: pause.METADATA.path,
        path: pause.path(id),
    });
}
exports.pause = pause;
(function (pause) {
    pause.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/marketing-campaigns/:id/pause",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    pause.path = (id) => `/shop/mkt-os/marketing-campaigns/${encodeURIComponent(id?.toString() ?? "null")}/pause`;
})(pause || (exports.pause = pause = {}));
async function resume(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...resume.METADATA,
        template: resume.METADATA.path,
        path: resume.path(id),
    });
}
exports.resume = resume;
(function (resume) {
    resume.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/marketing-campaigns/:id/resume",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    resume.path = (id) => `/shop/mkt-os/marketing-campaigns/${encodeURIComponent(id?.toString() ?? "null")}/resume`;
})(resume || (exports.resume = resume = {}));
async function stop(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...stop.METADATA,
        template: stop.METADATA.path,
        path: stop.path(id),
    });
}
exports.stop = stop;
(function (stop) {
    stop.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/marketing-campaigns/:id/stop",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    stop.path = (id) => `/shop/mkt-os/marketing-campaigns/${encodeURIComponent(id?.toString() ?? "null")}/stop`;
})(stop || (exports.stop = stop = {}));
//# sourceMappingURL=index.js.map