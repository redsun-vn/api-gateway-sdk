"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.removeAttachment = exports.addAttachment = exports.attachment = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function attachment(connection, id, fileId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...attachment.METADATA,
        template: attachment.METADATA.path,
        path: attachment.path(id, fileId, query),
    });
}
exports.attachment = attachment;
(function (attachment) {
    attachment.METADATA = {
        method: "GET",
        path: "/shop/accounting/reclassification-vouchers/:id/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    attachment.path = (id, fileId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/reclassification-vouchers/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(attachment || (exports.attachment = attachment = {}));
async function addAttachment(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...addAttachment.METADATA,
        template: addAttachment.METADATA.path,
        path: addAttachment.path(id, query),
    }, data);
}
exports.addAttachment = addAttachment;
(function (addAttachment) {
    addAttachment.METADATA = {
        method: "POST",
        path: "/shop/accounting/reclassification-vouchers/:id/attachments",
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
    addAttachment.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/reclassification-vouchers/${encodeURIComponent(id?.toString() ?? "null")}/attachments`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(addAttachment || (exports.addAttachment = addAttachment = {}));
async function removeAttachment(connection, id, fileId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...removeAttachment.METADATA,
        template: removeAttachment.METADATA.path,
        path: removeAttachment.path(id, fileId, query),
    });
}
exports.removeAttachment = removeAttachment;
(function (removeAttachment) {
    removeAttachment.METADATA = {
        method: "DELETE",
        path: "/shop/accounting/reclassification-vouchers/:id/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    removeAttachment.path = (id, fileId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/reclassification-vouchers/${encodeURIComponent(id?.toString() ?? "null")}/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(removeAttachment || (exports.removeAttachment = removeAttachment = {}));
//# sourceMappingURL=index.js.map