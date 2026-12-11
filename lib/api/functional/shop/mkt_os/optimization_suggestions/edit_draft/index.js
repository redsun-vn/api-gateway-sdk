"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editDraft = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function editDraft(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...editDraft.METADATA,
        template: editDraft.METADATA.path,
        path: editDraft.path(id),
    });
}
exports.editDraft = editDraft;
(function (editDraft) {
    editDraft.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/optimization-suggestions/:id/edit-draft",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    editDraft.path = (id) => `/shop/mkt-os/optimization-suggestions/${encodeURIComponent(id?.toString() ?? "null")}/edit-draft`;
})(editDraft || (exports.editDraft = editDraft = {}));
//# sourceMappingURL=index.js.map