"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ofRecords = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function ofRecords(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...ofRecords.METADATA,
        template: ofRecords.METADATA.path,
        path: ofRecords.path(query),
    });
}
exports.ofRecords = ofRecords;
(function (ofRecords) {
    ofRecords.METADATA = {
        method: "GET",
        path: "/shop/finance/tasks/of-records",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    ofRecords.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/finance/tasks/of-records";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(ofRecords || (exports.ofRecords = ofRecords = {}));
//# sourceMappingURL=index.js.map