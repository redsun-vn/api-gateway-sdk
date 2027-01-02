"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.departmentCosts = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function departmentCosts(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...departmentCosts.METADATA,
        template: departmentCosts.METADATA.path,
        path: departmentCosts.path(query),
    });
}
exports.departmentCosts = departmentCosts;
(function (departmentCosts) {
    departmentCosts.METADATA = {
        method: "GET",
        path: "/shop/accounting/management-reports/department-costs",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    departmentCosts.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/management-reports/department-costs";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(departmentCosts || (exports.departmentCosts = departmentCosts = {}));
//# sourceMappingURL=index.js.map