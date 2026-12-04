"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.shopEvents = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function shopEvents(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...shopEvents.METADATA,
        template: shopEvents.METADATA.path,
        path: shopEvents.path(query),
    });
}
exports.shopEvents = shopEvents;
(function (shopEvents) {
    shopEvents.METADATA = {
        method: "GET",
        path: "/shop/workspace/dms/events",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    shopEvents.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/dms/events";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(shopEvents || (exports.shopEvents = shopEvents = {}));
//# sourceMappingURL=index.js.map