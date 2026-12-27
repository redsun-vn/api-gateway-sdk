"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assignees = exports.assigneesOfRecord = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function assigneesOfRecord(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...assigneesOfRecord.METADATA,
        template: assigneesOfRecord.METADATA.path,
        path: assigneesOfRecord.path(query),
    });
}
exports.assigneesOfRecord = assigneesOfRecord;
(function (assigneesOfRecord) {
    assigneesOfRecord.METADATA = {
        method: "GET",
        path: "/shop/finance/tasks/assignees",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    assigneesOfRecord.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/finance/tasks/assignees";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(assigneesOfRecord || (exports.assigneesOfRecord = assigneesOfRecord = {}));
async function assignees(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...assignees.METADATA,
        template: assignees.METADATA.path,
        path: assignees.path(id),
    });
}
exports.assignees = assignees;
(function (assignees) {
    assignees.METADATA = {
        method: "GET",
        path: "/shop/finance/tasks/:id/assignees",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    assignees.path = (id) => `/shop/finance/tasks/${encodeURIComponent(id?.toString() ?? "null")}/assignees`;
})(assignees || (exports.assignees = assignees = {}));
//# sourceMappingURL=index.js.map