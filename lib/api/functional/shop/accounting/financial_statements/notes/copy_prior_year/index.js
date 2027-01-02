"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.copyPriorYearNotes = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function copyPriorYearNotes(connection, id, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...copyPriorYearNotes.METADATA,
        template: copyPriorYearNotes.METADATA.path,
        path: copyPriorYearNotes.path(id, query),
    }, data);
}
exports.copyPriorYearNotes = copyPriorYearNotes;
(function (copyPriorYearNotes) {
    copyPriorYearNotes.METADATA = {
        method: "PUT",
        path: "/shop/accounting/financial-statements/:id/notes/copy-prior-year",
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
    copyPriorYearNotes.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/${encodeURIComponent(id?.toString() ?? "null")}/notes/copy-prior-year`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(copyPriorYearNotes || (exports.copyPriorYearNotes = copyPriorYearNotes = {}));
//# sourceMappingURL=index.js.map