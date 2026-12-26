"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.department = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function department(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...department.METADATA,
        template: department.METADATA.path,
        path: department.path(query),
    });
}
exports.department = department;
(function (department) {
    department.METADATA = {
        method: "GET",
        path: "/shop/accounting/approval-requests/all",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    department.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/approval-requests/all";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(department || (exports.department = department = {}));
//# sourceMappingURL=index.js.map