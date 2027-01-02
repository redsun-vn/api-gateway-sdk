"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveDefault = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function saveDefault(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveDefault.METADATA,
        template: saveDefault.METADATA.path,
        path: saveDefault.path(query),
    }, data);
}
exports.saveDefault = saveDefault;
(function (saveDefault) {
    saveDefault.METADATA = {
        method: "PUT",
        path: "/shop/accounting/department-cost-mappings/default",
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
    saveDefault.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/department-cost-mappings/default";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveDefault || (exports.saveDefault = saveDefault = {}));
//# sourceMappingURL=index.js.map