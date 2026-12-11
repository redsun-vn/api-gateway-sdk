"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.programOverview = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function programOverview(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...programOverview.METADATA,
        template: programOverview.METADATA.path,
        path: programOverview.path(query),
    });
}
exports.programOverview = programOverview;
(function (programOverview) {
    programOverview.METADATA = {
        method: "GET",
        path: "/shop/analytics/loyalty/program-overview",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    programOverview.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/analytics/loyalty/program-overview";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(programOverview || (exports.programOverview = programOverview = {}));
//# sourceMappingURL=index.js.map