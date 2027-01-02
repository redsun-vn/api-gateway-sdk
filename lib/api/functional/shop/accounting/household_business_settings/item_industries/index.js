"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.assign = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function assign(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...assign.METADATA,
        template: assign.METADATA.path,
        path: assign.path(query),
    }, data);
}
exports.assign = assign;
(function (assign) {
    assign.METADATA = {
        method: "PUT",
        path: "/shop/accounting/household-business-settings/item-industries",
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
    assign.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/household-business-settings/item-industries";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(assign || (exports.assign = assign = {}));
//# sourceMappingURL=index.js.map