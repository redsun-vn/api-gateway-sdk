"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.chooseAccount = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function chooseAccount(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...chooseAccount.METADATA,
        template: chooseAccount.METADATA.path,
        path: chooseAccount.path(id, query),
    }, data);
}
exports.chooseAccount = chooseAccount;
(function (chooseAccount) {
    chooseAccount.METADATA = {
        method: "PUT",
        path: "/shop/accounting/posting-queue/:id/choose-account",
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
    chooseAccount.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/posting-queue/${encodeURIComponent(id?.toString() ?? "null")}/choose-account`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(chooseAccount || (exports.chooseAccount = chooseAccount = {}));
//# sourceMappingURL=index.js.map