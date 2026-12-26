"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.cancelChange = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function cancelChange(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...cancelChange.METADATA,
        template: cancelChange.METADATA.path,
        path: cancelChange.path(id, query),
    });
}
exports.cancelChange = cancelChange;
(function (cancelChange) {
    cancelChange.METADATA = {
        method: "PUT",
        path: "/shop/accounting/approval-policies/change-requests/:id/cancel",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    cancelChange.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/approval-policies/change-requests/${encodeURIComponent(id?.toString() ?? "null")}/cancel`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(cancelChange || (exports.cancelChange = cancelChange = {}));
//# sourceMappingURL=index.js.map