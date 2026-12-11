"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getTaskReplyDraft = exports.requestTaskReplyDraft = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function requestTaskReplyDraft(connection, taskId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...requestTaskReplyDraft.METADATA,
        template: requestTaskReplyDraft.METADATA.path,
        path: requestTaskReplyDraft.path(taskId),
    });
}
exports.requestTaskReplyDraft = requestTaskReplyDraft;
(function (requestTaskReplyDraft) {
    requestTaskReplyDraft.METADATA = {
        method: "POST",
        path: "/shop/crm/tasks/:taskId/ai-reply-draft",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    requestTaskReplyDraft.path = (taskId) => `/shop/crm/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/ai-reply-draft`;
})(requestTaskReplyDraft || (exports.requestTaskReplyDraft = requestTaskReplyDraft = {}));
async function getTaskReplyDraft(connection, taskId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...getTaskReplyDraft.METADATA,
        template: getTaskReplyDraft.METADATA.path,
        path: getTaskReplyDraft.path(taskId),
    });
}
exports.getTaskReplyDraft = getTaskReplyDraft;
(function (getTaskReplyDraft) {
    getTaskReplyDraft.METADATA = {
        method: "GET",
        path: "/shop/crm/tasks/:taskId/ai-reply-draft",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    getTaskReplyDraft.path = (taskId) => `/shop/crm/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/ai-reply-draft`;
})(getTaskReplyDraft || (exports.getTaskReplyDraft = getTaskReplyDraft = {}));
//# sourceMappingURL=index.js.map