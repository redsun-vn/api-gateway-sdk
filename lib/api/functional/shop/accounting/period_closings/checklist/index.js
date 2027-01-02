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
exports.checklist = exports.complete = exports.tasks = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.tasks = __importStar(require("./tasks"));
exports.complete = __importStar(require("./complete"));
async function checklist(connection, periodId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...checklist.METADATA,
        template: checklist.METADATA.path,
        path: checklist.path(periodId, query),
    });
}
exports.checklist = checklist;
(function (checklist) {
    checklist.METADATA = {
        method: "GET",
        path: "/shop/accounting/period-closings/:periodId/checklist",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    checklist.path = (periodId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/period-closings/${encodeURIComponent(periodId?.toString() ?? "null")}/checklist`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(checklist || (exports.checklist = checklist = {}));
//# sourceMappingURL=index.js.map