"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.approveSchedule = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function approveSchedule(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...approveSchedule.METADATA,
        template: approveSchedule.METADATA.path,
        path: approveSchedule.path(id, query),
    }, data);
}
exports.approveSchedule = approveSchedule;
(function (approveSchedule) {
    approveSchedule.METADATA = {
        method: "PUT",
        path: "/shop/accounting/prepaid-expenses/:id/schedule/approve",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    approveSchedule.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/prepaid-expenses/${encodeURIComponent(id?.toString() ?? "null")}/schedule/approve`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(approveSchedule || (exports.approveSchedule = approveSchedule = {}));
//# sourceMappingURL=index.js.map