"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.editAgain = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function editAgain(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...editAgain.METADATA,
        template: editAgain.METADATA.path,
        path: editAgain.path(id, query),
    }, data);
}
exports.editAgain = editAgain;
(function (editAgain) {
    editAgain.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/edit-again",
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
    editAgain.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/edit-again`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(editAgain || (exports.editAgain = editAgain = {}));
//# sourceMappingURL=index.js.map