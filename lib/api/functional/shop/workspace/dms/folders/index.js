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
exports.trashFolder = exports.renameFolder = exports.createFolder = exports.tree = exports.restore = exports.ai_excluded = exports.move = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.move = __importStar(require("./move"));
exports.ai_excluded = __importStar(require("./ai_excluded"));
exports.restore = __importStar(require("./restore"));
async function tree(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...tree.METADATA,
        template: tree.METADATA.path,
        path: tree.path(query),
    });
}
exports.tree = tree;
(function (tree) {
    tree.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/folders/tree",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    tree.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/folders/tree";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(tree || (exports.tree = tree = {}));
async function createFolder(connection, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createFolder.METADATA,
        template: createFolder.METADATA.path,
        path: createFolder.path(),
    }, body);
}
exports.createFolder = createFolder;
(function (createFolder) {
    createFolder.METADATA = {
        method: "POST",
        path: "/shop/workspace/dms/folders",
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
    createFolder.path = () => "/shop/workspace/dms/folders";
})(createFolder || (exports.createFolder = createFolder = {}));
async function renameFolder(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...renameFolder.METADATA,
        template: renameFolder.METADATA.path,
        path: renameFolder.path(id),
    }, body);
}
exports.renameFolder = renameFolder;
(function (renameFolder) {
    renameFolder.METADATA = {
        method: "PATCH",
        path: "/shop/workspace/dms/folders/:id",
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
    renameFolder.path = (id) => `/shop/workspace/dms/folders/${encodeURIComponent(id?.toString() ?? "null")}`;
})(renameFolder || (exports.renameFolder = renameFolder = {}));
async function trashFolder(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...trashFolder.METADATA,
        template: trashFolder.METADATA.path,
        path: trashFolder.path(id),
    });
}
exports.trashFolder = trashFolder;
(function (trashFolder) {
    trashFolder.METADATA = {
        method: "DELETE",
        path: "/shop/workspace/dms/folders/:id",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    trashFolder.path = (id) => `/shop/workspace/dms/folders/${encodeURIComponent(id?.toString() ?? "null")}`;
})(trashFolder || (exports.trashFolder = trashFolder = {}));
//# sourceMappingURL=index.js.map