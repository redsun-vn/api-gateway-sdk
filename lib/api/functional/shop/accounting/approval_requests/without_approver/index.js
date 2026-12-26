"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.withoutApprover = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function withoutApprover(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...withoutApprover.METADATA,
        template: withoutApprover.METADATA.path,
        path: withoutApprover.path(query),
    });
}
exports.withoutApprover = withoutApprover;
(function (withoutApprover) {
    withoutApprover.METADATA = {
        method: "GET",
        path: "/shop/accounting/approval-requests/without-approver",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    withoutApprover.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/approval-requests/without-approver";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(withoutApprover || (exports.withoutApprover = withoutApprover = {}));
//# sourceMappingURL=index.js.map