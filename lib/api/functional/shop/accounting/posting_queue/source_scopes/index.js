"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveSourceScopes = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function saveSourceScopes(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveSourceScopes.METADATA,
        template: saveSourceScopes.METADATA.path,
        path: saveSourceScopes.path(query),
    }, data);
}
exports.saveSourceScopes = saveSourceScopes;
(function (saveSourceScopes) {
    saveSourceScopes.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/source-scopes",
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
    saveSourceScopes.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/posting-queue/source-scopes";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveSourceScopes || (exports.saveSourceScopes = saveSourceScopes = {}));
//# sourceMappingURL=index.js.map