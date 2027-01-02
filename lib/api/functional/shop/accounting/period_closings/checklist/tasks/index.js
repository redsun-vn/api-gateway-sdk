"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.create = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function create(connection, periodId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...create.METADATA,
        template: create.METADATA.path,
        path: create.path(periodId, query),
    });
}
exports.create = create;
(function (create) {
    create.METADATA = {
        method: "POST",
        path: "/shop/accounting/period-closings/:periodId/checklist/tasks",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    create.path = (periodId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/period-closings/${encodeURIComponent(periodId?.toString() ?? "null")}/checklist/tasks`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(create || (exports.create = create = {}));
//# sourceMappingURL=index.js.map