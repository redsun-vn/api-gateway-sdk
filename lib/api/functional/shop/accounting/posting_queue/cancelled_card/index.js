"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.settleCancelledCard = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function settleCancelledCard(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...settleCancelledCard.METADATA,
        template: settleCancelledCard.METADATA.path,
        path: settleCancelledCard.path(id, query),
    }, data);
}
exports.settleCancelledCard = settleCancelledCard;
(function (settleCancelledCard) {
    settleCancelledCard.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/cancelled-card",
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
    settleCancelledCard.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/cancelled-card`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(settleCancelledCard || (exports.settleCancelledCard = settleCancelledCard = {}));
//# sourceMappingURL=index.js.map