"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editReturnNote = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function editReturnNote(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...editReturnNote.METADATA,
        template: editReturnNote.METADATA.path,
        path: editReturnNote.path(id),
    }, body);
}
exports.editReturnNote = editReturnNote;
(function (editReturnNote) {
    editReturnNote.METADATA = {
        method: "PUT",
        path: "/admin/cms/themes/:id/return-note",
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
    editReturnNote.path = (id) => `/admin/cms/themes/${encodeURIComponent(id?.toString() ?? "null")}/return-note`;
})(editReturnNote || (exports.editReturnNote = editReturnNote = {}));
//# sourceMappingURL=index.js.map