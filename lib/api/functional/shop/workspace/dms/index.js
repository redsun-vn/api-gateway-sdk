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
exports.libraries = exports.document_types = exports.tags = exports.public_links = exports.embedding_status = exports.shares = exports.quota = exports.settings = exports.saved_searches = exports.search = exports.match_rules = exports.sanity_issues = exports.retention_policies = exports.folders = exports.events = exports.documents = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.documents = __importStar(require("./documents"));
exports.events = __importStar(require("./events"));
exports.folders = __importStar(require("./folders"));
exports.retention_policies = __importStar(require("./retention_policies"));
exports.sanity_issues = __importStar(require("./sanity_issues"));
exports.match_rules = __importStar(require("./match_rules"));
exports.search = __importStar(require("./search"));
exports.saved_searches = __importStar(require("./saved_searches"));
exports.settings = __importStar(require("./settings"));
exports.quota = __importStar(require("./quota"));
exports.shares = __importStar(require("./shares"));
exports.embedding_status = __importStar(require("./embedding_status"));
exports.public_links = __importStar(require("./public_links"));
exports.tags = __importStar(require("./tags"));
exports.document_types = __importStar(require("./document_types"));
async function libraries(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...libraries.METADATA,
        template: libraries.METADATA.path,
        path: libraries.path(query),
    });
}
exports.libraries = libraries;
(function (libraries) {
    libraries.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/libraries",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    libraries.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/libraries";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(libraries || (exports.libraries = libraries = {}));
//# sourceMappingURL=index.js.map