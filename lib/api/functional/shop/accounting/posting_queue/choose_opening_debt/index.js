"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chooseOpeningDebt = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function chooseOpeningDebt(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...chooseOpeningDebt.METADATA,
        template: chooseOpeningDebt.METADATA.path,
        path: chooseOpeningDebt.path(id, query),
    }, data);
}
exports.chooseOpeningDebt = chooseOpeningDebt;
(function (chooseOpeningDebt) {
    chooseOpeningDebt.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/choose-opening-debt",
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
    chooseOpeningDebt.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/choose-opening-debt`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(chooseOpeningDebt || (exports.chooseOpeningDebt = chooseOpeningDebt = {}));
//# sourceMappingURL=index.js.map