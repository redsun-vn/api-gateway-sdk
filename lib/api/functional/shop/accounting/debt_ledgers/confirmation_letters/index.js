"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.issueLetter = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function issueLetter(connection, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...issueLetter.METADATA,
        template: issueLetter.METADATA.path,
        path: issueLetter.path(query),
    }, data);
}
exports.issueLetter = issueLetter;
(function (issueLetter) {
    issueLetter.METADATA = {
        method: "POST",
        path: "/shop/accounting/debt-ledgers/confirmation-letters",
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
    issueLetter.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/debt-ledgers/confirmation-letters";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(issueLetter || (exports.issueLetter = issueLetter = {}));
//# sourceMappingURL=index.js.map