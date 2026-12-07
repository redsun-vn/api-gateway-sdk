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
exports.deleteAttachment = exports.addAttachment = exports.access = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.access = __importStar(require("./access"));
async function addAttachment(connection, id, taskId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...addAttachment.METADATA,
        template: addAttachment.METADATA.path,
        path: addAttachment.path(id, taskId),
    }, body);
}
exports.addAttachment = addAttachment;
(function (addAttachment) {
    addAttachment.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/attachments",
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
    addAttachment.path = (id, taskId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/attachments`;
})(addAttachment || (exports.addAttachment = addAttachment = {}));
async function deleteAttachment(connection, id, taskId, attachmentId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteAttachment.METADATA,
        template: deleteAttachment.METADATA.path,
        path: deleteAttachment.path(id, taskId, attachmentId),
    });
}
exports.deleteAttachment = deleteAttachment;
(function (deleteAttachment) {
    deleteAttachment.METADATA = {
        method: "DELETE",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/attachments/:attachmentId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteAttachment.path = (id, taskId, attachmentId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/attachments/${encodeURIComponent(attachmentId?.toString() ?? "null")}`;
})(deleteAttachment || (exports.deleteAttachment = deleteAttachment = {}));
//# sourceMappingURL=index.js.map