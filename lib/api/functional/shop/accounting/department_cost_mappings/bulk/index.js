"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveMany = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function saveMany(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveMany.METADATA,
        template: saveMany.METADATA.path,
        path: saveMany.path(query),
    }, data);
}
exports.saveMany = saveMany;
(function (saveMany) {
    saveMany.METADATA = {
        method: "PUT",
        path: "/shop/accounting/department-cost-mappings/bulk",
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
    saveMany.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/department-cost-mappings/bulk";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveMany || (exports.saveMany = saveMany = {}));
//# sourceMappingURL=index.js.map