"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.previewStored = exports.previewPattern = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function previewPattern(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...previewPattern.METADATA,
        template: previewPattern.METADATA.path,
        path: previewPattern.path(query),
    });
}
exports.previewPattern = previewPattern;
(function (previewPattern) {
    previewPattern.METADATA = {
        method: "GET",
        path: "/shop/settings/code-sequences/preview",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    previewPattern.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/settings/code-sequences/preview";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(previewPattern || (exports.previewPattern = previewPattern = {}));
async function previewStored(connection, id, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...previewStored.METADATA,
        template: previewStored.METADATA.path,
        path: previewStored.path(id, query),
    });
}
exports.previewStored = previewStored;
(function (previewStored) {
    previewStored.METADATA = {
        method: "GET",
        path: "/shop/settings/code-sequences/:id/preview",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    previewStored.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/settings/code-sequences/${encodeURIComponent(id?.toString() ?? "null")}/preview`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(previewStored || (exports.previewStored = previewStored = {}));
//# sourceMappingURL=index.js.map