"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.activityMetrics = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function activityMetrics(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...activityMetrics.METADATA,
        template: activityMetrics.METADATA.path,
        path: activityMetrics.path(id, query),
    });
}
exports.activityMetrics = activityMetrics;
(function (activityMetrics) {
    activityMetrics.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/activity-metrics",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    activityMetrics.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/activity-metrics`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(activityMetrics || (exports.activityMetrics = activityMetrics = {}));
//# sourceMappingURL=index.js.map