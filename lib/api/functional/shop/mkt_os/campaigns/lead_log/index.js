"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.leadLog = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function leadLog(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...leadLog.METADATA,
        template: leadLog.METADATA.path,
        path: leadLog.path(id, query),
    });
}
exports.leadLog = leadLog;
(function (leadLog) {
    leadLog.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/lead-log",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    leadLog.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/lead-log`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(leadLog || (exports.leadLog = leadLog = {}));
//# sourceMappingURL=index.js.map