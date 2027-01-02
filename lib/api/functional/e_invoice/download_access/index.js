"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.requestDownloadAccess = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function requestDownloadAccess(connection, input) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...requestDownloadAccess.METADATA,
        template: requestDownloadAccess.METADATA.path,
        path: requestDownloadAccess.path(),
    }, input);
}
exports.requestDownloadAccess = requestDownloadAccess;
(function (requestDownloadAccess) {
    requestDownloadAccess.METADATA = {
        method: "POST",
        path: "/e-invoice/download-access",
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
    requestDownloadAccess.path = () => "/e-invoice/download-access";
})(requestDownloadAccess || (exports.requestDownloadAccess = requestDownloadAccess = {}));
//# sourceMappingURL=index.js.map