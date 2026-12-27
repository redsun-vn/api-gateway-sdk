"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openAttachment = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function openAttachment(connection, id, attachmentId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...openAttachment.METADATA,
        template: openAttachment.METADATA.path,
        path: openAttachment.path(id, attachmentId),
    });
}
exports.openAttachment = openAttachment;
(function (openAttachment) {
    openAttachment.METADATA = {
        method: "POST",
        path: "/shop/finance/tasks/:id/attachments/:attachmentId/access",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    openAttachment.path = (id, attachmentId) => `/shop/finance/tasks/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(attachmentId?.toString() ?? "null")}/access`;
})(openAttachment || (exports.openAttachment = openAttachment = {}));
//# sourceMappingURL=index.js.map