"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSubtask = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function createSubtask(connection, id, taskId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createSubtask.METADATA,
        template: createSubtask.METADATA.path,
        path: createSubtask.path(id, taskId),
    }, body);
}
exports.createSubtask = createSubtask;
(function (createSubtask) {
    createSubtask.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/subtasks",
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
    createSubtask.path = (id, taskId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/subtasks`;
})(createSubtask || (exports.createSubtask = createSubtask = {}));
//# sourceMappingURL=index.js.map