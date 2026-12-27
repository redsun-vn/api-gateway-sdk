"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.upload = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function upload(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...upload.METADATA,
        template: upload.METADATA.path,
        path: upload.path(),
    });
}
exports.upload = upload;
(function (upload) {
    upload.METADATA = {
        method: "POST",
        path: "/shop/accounting/attachments",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    upload.path = () => "/shop/accounting/attachments";
})(upload || (exports.upload = upload = {}));
//# sourceMappingURL=index.js.map