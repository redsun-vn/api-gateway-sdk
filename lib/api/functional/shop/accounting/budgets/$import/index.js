"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.$import = exports.template = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function template(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...template.METADATA,
        template: template.METADATA.path,
        path: template.path(query),
    });
}
exports.template = template;
(function (template) {
    template.METADATA = {
        method: "GET",
        path: "/shop/accounting/budgets/import/template",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    template.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budgets/import/template";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(template || (exports.template = template = {}));
async function $import(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...$import.METADATA,
        template: $import.METADATA.path,
        path: $import.path(query),
    });
}
exports.$import = $import;
(function ($import) {
    $import.METADATA = {
        method: "POST",
        path: "/shop/accounting/budgets/import",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    $import.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budgets/import";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})($import || (exports.$import = $import = {}));
//# sourceMappingURL=index.js.map