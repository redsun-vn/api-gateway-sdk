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
exports.savePriorYear = exports.priorYear = exports.attachments = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.attachments = __importStar(require("./attachments"));
async function priorYear(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...priorYear.METADATA,
        template: priorYear.METADATA.path,
        path: priorYear.path(id, query),
    });
}
exports.priorYear = priorYear;
(function (priorYear) {
    priorYear.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/:id/prior-year",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    priorYear.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/prior-year`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(priorYear || (exports.priorYear = priorYear = {}));
async function savePriorYear(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...savePriorYear.METADATA,
        template: savePriorYear.METADATA.path,
        path: savePriorYear.path(id, query),
    }, data);
}
exports.savePriorYear = savePriorYear;
(function (savePriorYear) {
    savePriorYear.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/prior-year",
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
    savePriorYear.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/prior-year`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(savePriorYear || (exports.savePriorYear = savePriorYear = {}));
//# sourceMappingURL=index.js.map