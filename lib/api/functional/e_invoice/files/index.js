"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadByCode = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function downloadByCode(connection, downloadCode) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...downloadByCode.METADATA,
        template: downloadByCode.METADATA.path,
        path: downloadByCode.path(downloadCode),
    });
}
exports.downloadByCode = downloadByCode;
(function (downloadByCode) {
    downloadByCode.METADATA = {
        method: "GET",
        path: "/e-invoice/files/:downloadCode",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    downloadByCode.path = (downloadCode) => `/e-invoice/files/${encodeURIComponent(downloadCode?.toString() ?? "null")}`;
})(downloadByCode || (exports.downloadByCode = downloadByCode = {}));
//# sourceMappingURL=index.js.map