"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.undoStep = exports.completeStep = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function completeStep(connection, periodId, step, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...completeStep.METADATA,
        template: completeStep.METADATA.path,
        path: completeStep.path(periodId, step, query),
    }, data);
}
exports.completeStep = completeStep;
(function (completeStep) {
    completeStep.METADATA = {
        method: "PUT",
        path: "/shop/accounting/period-closings/:periodId/checklist/:step/complete",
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
    completeStep.path = (periodId, step, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/period-closings/${encodeURIComponent(periodId?.toString() ?? "null")}/checklist/${encodeURIComponent(step?.toString() ?? "null")}/complete`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(completeStep || (exports.completeStep = completeStep = {}));
async function undoStep(connection, periodId, step, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...undoStep.METADATA,
        template: undoStep.METADATA.path,
        path: undoStep.path(periodId, step, query),
    });
}
exports.undoStep = undoStep;
(function (undoStep) {
    undoStep.METADATA = {
        method: "DELETE",
        path: "/shop/accounting/period-closings/:periodId/checklist/:step/complete",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    undoStep.path = (periodId, step, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/period-closings/${encodeURIComponent(periodId?.toString() ?? "null")}/checklist/${encodeURIComponent(step?.toString() ?? "null")}/complete`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(undoStep || (exports.undoStep = undoStep = {}));
//# sourceMappingURL=index.js.map