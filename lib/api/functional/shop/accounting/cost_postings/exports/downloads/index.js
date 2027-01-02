"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.findDownloads = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function findDownloads(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...findDownloads.METADATA,
        template: findDownloads.METADATA.path,
        path: findDownloads.path(id),
    });
}
exports.findDownloads = findDownloads;
(function (findDownloads) {
    findDownloads.METADATA = {
        method: "GET",
        path: "/shop/accounting/cost-postings/exports/:id/downloads",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    findDownloads.path = (id) => `/shop/accounting/cost-postings/exports/${encodeURIComponent(id?.toString() ?? "null")}/downloads`;
})(findDownloads || (exports.findDownloads = findDownloads = {}));
//# sourceMappingURL=index.js.map