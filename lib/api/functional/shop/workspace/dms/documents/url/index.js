"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.issueUrl = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function issueUrl(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...issueUrl.METADATA,
        template: issueUrl.METADATA.path,
        path: issueUrl.path(id, query),
    });
}
exports.issueUrl = issueUrl;
(function (issueUrl) {
    issueUrl.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/documents/:id/url",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    issueUrl.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/workspace/dms/documents/${encodeURIComponent(id?.toString() ?? "null")}/url`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(issueUrl || (exports.issueUrl = issueUrl = {}));
//# sourceMappingURL=index.js.map