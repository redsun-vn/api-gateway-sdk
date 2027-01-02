"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.drillDown = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function drillDown(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...drillDown.METADATA,
        template: drillDown.METADATA.path,
        path: drillDown.path(query),
    });
}
exports.drillDown = drillDown;
(function (drillDown) {
    drillDown.METADATA = {
        method: "GET",
        path: "/shop/accounting/management-reports/profit-loss/drill-down",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    drillDown.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/management-reports/profit-loss/drill-down";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(drillDown || (exports.drillDown = drillDown = {}));
//# sourceMappingURL=index.js.map