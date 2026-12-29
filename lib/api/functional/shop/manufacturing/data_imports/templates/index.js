"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.template = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function template(connection, kind) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...template.METADATA,
        template: template.METADATA.path,
        path: template.path(kind),
    });
}
exports.template = template;
(function (template) {
    template.METADATA = {
        method: "GET",
        path: "/shop/manufacturing/data-imports/templates/:kind",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    template.path = (kind) => `/shop/manufacturing/data-imports/templates/${encodeURIComponent(kind?.toString() ?? "null")}`;
})(template || (exports.template = template = {}));
//# sourceMappingURL=index.js.map