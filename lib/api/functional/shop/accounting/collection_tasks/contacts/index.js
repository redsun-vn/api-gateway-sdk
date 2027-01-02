"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.addContact = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function addContact(connection, id, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...addContact.METADATA,
        template: addContact.METADATA.path,
        path: addContact.path(id),
    }, data);
}
exports.addContact = addContact;
(function (addContact) {
    addContact.METADATA = {
        method: "POST",
        path: "/shop/accounting/collection-tasks/:id/contacts",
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
    addContact.path = (id) => `/shop/accounting/collection-tasks/${encodeURIComponent(id?.toString() ?? "null")}/contacts`;
})(addContact || (exports.addContact = addContact = {}));
//# sourceMappingURL=index.js.map