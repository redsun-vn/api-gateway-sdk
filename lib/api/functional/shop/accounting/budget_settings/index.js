"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.save = exports.show = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function show(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...show.METADATA,
        template: show.METADATA.path,
        path: show.path(query),
    });
}
exports.show = show;
(function (show) {
    show.METADATA = {
        method: "GET",
        path: "/shop/accounting/budget-settings",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    show.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-settings";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(show || (exports.show = show = {}));
async function save(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...save.METADATA,
        template: save.METADATA.path,
        path: save.path(query),
    }, data);
}
exports.save = save;
(function (save) {
    save.METADATA = {
        method: "PUT",
        path: "/shop/accounting/budget-settings",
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
    save.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/budget-settings";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(save || (exports.save = save = {}));
//# sourceMappingURL=index.js.map