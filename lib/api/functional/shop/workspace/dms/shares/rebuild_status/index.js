"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rebuildStatus = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rebuildStatus(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...rebuildStatus.METADATA,
        template: rebuildStatus.METADATA.path,
        path: rebuildStatus.path(query),
    });
}
exports.rebuildStatus = rebuildStatus;
(function (rebuildStatus) {
    rebuildStatus.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/shares/rebuild-status",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    rebuildStatus.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/shares/rebuild-status";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rebuildStatus || (exports.rebuildStatus = rebuildStatus = {}));
//# sourceMappingURL=index.js.map