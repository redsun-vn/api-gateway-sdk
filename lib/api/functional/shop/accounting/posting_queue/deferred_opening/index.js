"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.answerDeferredOpening = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function answerDeferredOpening(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...answerDeferredOpening.METADATA,
        template: answerDeferredOpening.METADATA.path,
        path: answerDeferredOpening.path(id, query),
    }, data);
}
exports.answerDeferredOpening = answerDeferredOpening;
(function (answerDeferredOpening) {
    answerDeferredOpening.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/deferred-opening",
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
    answerDeferredOpening.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/deferred-opening`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(answerDeferredOpening || (exports.answerDeferredOpening = answerDeferredOpening = {}));
//# sourceMappingURL=index.js.map