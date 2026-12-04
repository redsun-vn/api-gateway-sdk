"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setTaskStatus = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function setTaskStatus(connection, id, taskId, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...setTaskStatus.METADATA,
        template: setTaskStatus.METADATA.path,
        path: setTaskStatus.path(id, taskId),
    }, body);
}
exports.setTaskStatus = setTaskStatus;
(function (setTaskStatus) {
    setTaskStatus.METADATA = {
        method: "PATCH",
        path: "/shop/mkt-os/campaigns/:id/tasks/:taskId/status",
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
    setTaskStatus.path = (id, taskId) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/tasks/${encodeURIComponent(taskId?.toString() ?? "null")}/status`;
})(setTaskStatus || (exports.setTaskStatus = setTaskStatus = {}));
//# sourceMappingURL=index.js.map