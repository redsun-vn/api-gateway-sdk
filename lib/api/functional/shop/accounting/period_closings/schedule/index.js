"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.saveSchedule = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function saveSchedule(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...saveSchedule.METADATA,
        template: saveSchedule.METADATA.path,
        path: saveSchedule.path(query),
    }, data);
}
exports.saveSchedule = saveSchedule;
(function (saveSchedule) {
    saveSchedule.METADATA = {
        method: "PUT",
        path: "/shop/accounting/period-closings/schedule",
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
    saveSchedule.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/period-closings/schedule";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(saveSchedule || (exports.saveSchedule = saveSchedule = {}));
//# sourceMappingURL=index.js.map