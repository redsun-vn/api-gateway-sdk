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
exports.saveNote = exports.notes = exports.copy_prior_year = exports.cells = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.cells = __importStar(require("./cells"));
exports.copy_prior_year = __importStar(require("./copy_prior_year"));
async function notes(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...notes.METADATA,
        template: notes.METADATA.path,
        path: notes.path(query),
    });
}
exports.notes = notes;
(function (notes) {
    notes.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/notes",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    notes.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/financial-statements/notes";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(notes || (exports.notes = notes = {}));
async function saveNote(connection, id, section, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveNote.METADATA,
        template: saveNote.METADATA.path,
        path: saveNote.path(id, section, query),
    }, data);
}
exports.saveNote = saveNote;
(function (saveNote) {
    saveNote.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/notes/:section",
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
    saveNote.path = (id, section, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/notes/${encodeURIComponent(section?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveNote || (exports.saveNote = saveNote = {}));
//# sourceMappingURL=index.js.map