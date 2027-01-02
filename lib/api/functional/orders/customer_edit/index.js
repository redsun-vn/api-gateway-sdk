"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.customerEdit = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function customerEdit(connection, uuid, input) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...customerEdit.METADATA,
        template: customerEdit.METADATA.path,
        path: customerEdit.path(uuid),
    }, input);
}
exports.customerEdit = customerEdit;
(function (customerEdit) {
    customerEdit.METADATA = {
        method: "PUT",
        path: "/orders/:uuid/customer-edit",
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
    customerEdit.path = (uuid) => `/orders/${encodeURIComponent(uuid?.toString() ?? "null")}/customer-edit`;
})(customerEdit || (exports.customerEdit = customerEdit = {}));
//# sourceMappingURL=index.js.map