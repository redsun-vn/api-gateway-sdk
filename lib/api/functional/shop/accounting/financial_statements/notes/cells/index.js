"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.noteBreakdown = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function noteBreakdown(connection, section, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...noteBreakdown.METADATA,
        template: noteBreakdown.METADATA.path,
        path: noteBreakdown.path(section, query),
    });
}
exports.noteBreakdown = noteBreakdown;
(function (noteBreakdown) {
    noteBreakdown.METADATA = {
        method: "GET",
        path: "/shop/accounting/financial-statements/notes/:section/cells",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    noteBreakdown.path = (section, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/financial-statements/notes/${encodeURIComponent(section?.toString() ?? "null")}/cells`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(noteBreakdown || (exports.noteBreakdown = noteBreakdown = {}));
//# sourceMappingURL=index.js.map