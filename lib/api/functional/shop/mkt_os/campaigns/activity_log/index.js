"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activityLog = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function activityLog(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...activityLog.METADATA,
        template: activityLog.METADATA.path,
        path: activityLog.path(id, query),
    });
}
exports.activityLog = activityLog;
(function (activityLog) {
    activityLog.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/activity-log",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    activityLog.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/activity-log`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(activityLog || (exports.activityLog = activityLog = {}));
//# sourceMappingURL=index.js.map