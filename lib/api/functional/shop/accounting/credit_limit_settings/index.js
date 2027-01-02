"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveSettings = exports.settings = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function settings(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...settings.METADATA,
        template: settings.METADATA.path,
        path: settings.path(query),
    });
}
exports.settings = settings;
(function (settings) {
    settings.METADATA = {
        method: "GET",
        path: "/shop/accounting/credit-limit-settings",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    settings.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/credit-limit-settings";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(settings || (exports.settings = settings = {}));
async function saveSettings(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveSettings.METADATA,
        template: saveSettings.METADATA.path,
        path: saveSettings.path(query),
    }, data);
}
exports.saveSettings = saveSettings;
(function (saveSettings) {
    saveSettings.METADATA = {
        method: "PUT",
        path: "/shop/accounting/credit-limit-settings",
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
    saveSettings.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/credit-limit-settings";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveSettings || (exports.saveSettings = saveSettings = {}));
//# sourceMappingURL=index.js.map