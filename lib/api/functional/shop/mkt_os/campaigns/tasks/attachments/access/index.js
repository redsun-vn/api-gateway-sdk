"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openAttachment = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function openAttachment(connection, id, taskId, attachmentId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...openAttachment.METADATA,
        template: openAttachment.METADATA.path,
        path: openAttachment.path(id, taskId, attachmentId),
    });
}
exports.openAttachment = openAttachment;
(function (openAttachment) {
    openAttachment.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/attachments/:attachmentId/access",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    openAttachment.path = (id, taskId, attachmentId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/attachments/${encodeURIComponent(attachmentId?.toString() ?? "null")}/access`;
})(openAttachment || (exports.openAttachment = openAttachment = {}));
//# sourceMappingURL=index.js.map