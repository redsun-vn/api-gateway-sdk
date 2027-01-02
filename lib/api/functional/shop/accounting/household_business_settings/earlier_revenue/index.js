"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.confirmRevenue = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function confirmRevenue(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...confirmRevenue.METADATA,
        template: confirmRevenue.METADATA.path,
        path: confirmRevenue.path(query),
    }, data);
}
exports.confirmRevenue = confirmRevenue;
(function (confirmRevenue) {
    confirmRevenue.METADATA = {
        method: "PUT",
        path: "/shop/accounting/household-business-settings/earlier-revenue",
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
    confirmRevenue.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/household-business-settings/earlier-revenue";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(confirmRevenue || (exports.confirmRevenue = confirmRevenue = {}));
//# sourceMappingURL=index.js.map