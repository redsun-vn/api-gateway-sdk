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
exports.createDocument = exports.similar = exports.unarchive = exports.archive = exports.purge = exports.restore = exports.trash = exports.move = exports.bulk = exports.update = exports.get = exports.list = exports.versions = exports.url = exports.public_links = exports.search = exports.star = exports.events = exports.retry_extraction = exports.ai_excluded = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.ai_excluded = __importStar(require("./ai_excluded"));
exports.retry_extraction = __importStar(require("./retry_extraction"));
exports.events = __importStar(require("./events"));
exports.star = __importStar(require("./star"));
exports.search = __importStar(require("./search"));
exports.public_links = __importStar(require("./public_links"));
exports.url = __importStar(require("./url"));
exports.versions = __importStar(require("./versions"));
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
        path: "/shop/workspace/dms/documents",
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
        const location = "/shop/workspace/dms/documents";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(list || (exports.list = list = {}));
async function get(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...get.METADATA,
        template: get.METADATA.path,
        path: get.path(id),
    });
}
exports.get = get;
(function (get) {
    get.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    get.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}`;
})(get || (exports.get = get = {}));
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
        path: "/shop/workspace/dms/documents/:id",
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
    update.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}`;
})(update || (exports.update = update = {}));
async function bulk(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...bulk.METADATA,
        template: bulk.METADATA.path,
        path: bulk.path(),
    }, body);
}
exports.bulk = bulk;
(function (bulk) {
    bulk.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/bulk",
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
    bulk.path = () => "/shop/workspace/dms/documents/bulk";
})(bulk || (exports.bulk = bulk = {}));
async function move(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...move.METADATA,
        template: move.METADATA.path,
        path: move.path(id),
    }, body);
}
exports.move = move;
(function (move) {
    move.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/move",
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
    move.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/move`;
})(move || (exports.move = move = {}));
async function trash(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...trash.METADATA,
        template: trash.METADATA.path,
        path: trash.path(id, query),
    });
}
exports.trash = trash;
(function (trash) {
    trash.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/documents/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    trash.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(trash || (exports.trash = trash = {}));
async function restore(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...restore.METADATA,
        template: restore.METADATA.path,
        path: restore.path(id),
    });
}
exports.restore = restore;
(function (restore) {
    restore.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/restore",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    restore.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/restore`;
})(restore || (exports.restore = restore = {}));
async function purge(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...purge.METADATA,
        template: purge.METADATA.path,
        path: purge.path(id),
    });
}
exports.purge = purge;
(function (purge) {
    purge.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/documents/:id/purge",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    purge.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/purge`;
})(purge || (exports.purge = purge = {}));
async function archive(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...archive.METADATA,
        template: archive.METADATA.path,
        path: archive.path(id),
    });
}
exports.archive = archive;
(function (archive) {
    archive.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/archive",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    archive.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/archive`;
})(archive || (exports.archive = archive = {}));
async function unarchive(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...unarchive.METADATA,
        template: unarchive.METADATA.path,
        path: unarchive.path(id),
    }, body);
}
exports.unarchive = unarchive;
(function (unarchive) {
    unarchive.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents/:id/unarchive",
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
    unarchive.path = (id) => `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/unarchive`;
})(unarchive || (exports.unarchive = unarchive = {}));
async function similar(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...similar.METADATA,
        template: similar.METADATA.path,
        path: similar.path(id, query),
    });
}
exports.similar = similar;
(function (similar) {
    similar.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id/similar",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    similar.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/similar`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(similar || (exports.similar = similar = {}));
async function createDocument(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...createDocument.METADATA,
        template: createDocument.METADATA.path,
        path: createDocument.path(query),
    });
}
exports.createDocument = createDocument;
(function (createDocument) {
    createDocument.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/documents",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    createDocument.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/documents";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(createDocument || (exports.createDocument = createDocument = {}));
//# sourceMappingURL=index.js.map