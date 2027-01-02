"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.openEvidence = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function openEvidence(connection, id, fileId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...openEvidence.METADATA,
        template: openEvidence.METADATA.path,
        path: openEvidence.path(id, fileId, query),
    });
}
exports.openEvidence = openEvidence;
(function (openEvidence) {
    openEvidence.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/:id/prior-year/attachments/:fileId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    openEvidence.path = (id, fileId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/prior-year/attachments/${encodeURIComponent(fileId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(openEvidence || (exports.openEvidence = openEvidence = {}));
//# sourceMappingURL=index.js.map