"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteComment = exports.updateComment = exports.createComment = exports.listComments = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function listComments(connection, id, taskId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...listComments.METADATA,
        template: listComments.METADATA.path,
        path: listComments.path(id, taskId),
    });
}
exports.listComments = listComments;
(function (listComments) {
    listComments.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    listComments.path = (id, taskId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/comments`;
})(listComments || (exports.listComments = listComments = {}));
async function createComment(connection, id, taskId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createComment.METADATA,
        template: createComment.METADATA.path,
        path: createComment.path(id, taskId),
    }, body);
}
exports.createComment = createComment;
(function (createComment) {
    createComment.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments",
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
    createComment.path = (id, taskId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/comments`;
})(createComment || (exports.createComment = createComment = {}));
async function updateComment(connection, id, taskId, commentId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...updateComment.METADATA,
        template: updateComment.METADATA.path,
        path: updateComment.path(id, taskId, commentId),
    }, body);
}
exports.updateComment = updateComment;
(function (updateComment) {
    updateComment.METADATA = {
        method: "PATCH",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments/:commentId",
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
    updateComment.path = (id, taskId, commentId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/comments/${encodeURIComponent(commentId?.toString() ?? "null")}`;
})(updateComment || (exports.updateComment = updateComment = {}));
async function deleteComment(connection, id, taskId, commentId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...deleteComment.METADATA,
        template: deleteComment.METADATA.path,
        path: deleteComment.path(id, taskId, commentId),
    });
}
exports.deleteComment = deleteComment;
(function (deleteComment) {
    deleteComment.METADATA = {
        method: "DELETE",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/comments/:commentId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    deleteComment.path = (id, taskId, commentId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/comments/${encodeURIComponent(commentId?.toString() ?? "null")}`;
})(deleteComment || (exports.deleteComment = deleteComment = {}));
//# sourceMappingURL=index.js.map