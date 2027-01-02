"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rejectSchedule = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rejectSchedule(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...rejectSchedule.METADATA,
        template: rejectSchedule.METADATA.path,
        path: rejectSchedule.path(id, query),
    }, data);
}
exports.rejectSchedule = rejectSchedule;
(function (rejectSchedule) {
    rejectSchedule.METADATA = {
        method: "PUT",
        path: "/shop/accounting/prepaid-expenses/:id/schedule/reject",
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
    rejectSchedule.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/prepaid-expenses/${encodeURIComponent(id?.toString() ?? "null")}/schedule/reject`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rejectSchedule || (exports.rejectSchedule = rejectSchedule = {}));
//# sourceMappingURL=index.js.map