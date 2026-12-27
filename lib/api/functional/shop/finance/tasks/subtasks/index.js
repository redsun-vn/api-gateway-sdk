"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createSubtask = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function createSubtask(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createSubtask.METADATA,
        template: createSubtask.METADATA.path,
        path: createSubtask.path(id),
    }, body);
}
exports.createSubtask = createSubtask;
(function (createSubtask) {
    createSubtask.METADATA = {
        method: "POST",
        path: "/shop/finance/tasks/:id/subtasks",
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
    createSubtask.path = (id) => `/shop/finance/tasks/${encodeURIComponent(id?.toString() ?? "null")}/subtasks`;
})(createSubtask || (exports.createSubtask = createSubtask = {}));
//# sourceMappingURL=index.js.map