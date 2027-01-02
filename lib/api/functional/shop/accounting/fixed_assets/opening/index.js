"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createOpening = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function createOpening(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createOpening.METADATA,
        template: createOpening.METADATA.path,
        path: createOpening.path(query),
    }, data);
}
exports.createOpening = createOpening;
(function (createOpening) {
    createOpening.METADATA = {
        method: "POST",
        path: "/shop/accounting/fixed-assets/opening",
        request: {
            type: "application/json",
            encrypted: false,
        },
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    createOpening.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/fixed-assets/opening";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(createOpening || (exports.createOpening = createOpening = {}));
//# sourceMappingURL=index.js.map