"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.byTask = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function byTask(connection, taskId) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...byTask.METADATA,
        template: byTask.METADATA.path,
        path: byTask.path(taskId),
    });
}
exports.byTask = byTask;
(function (byTask) {
    byTask.METADATA = {
        method: "GET",
        path: "/shop/accounting/collection-tasks/by-task/:taskId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    byTask.path = (taskId) => `/shop/accounting/collection-tasks/by-task/${encodeURIComponent(taskId?.toString() ?? "null")}`;
})(byTask || (exports.byTask = byTask = {}));
//# sourceMappingURL=index.js.map