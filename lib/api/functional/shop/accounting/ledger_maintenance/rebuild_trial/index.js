"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rebuildTrial = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function rebuildTrial(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...rebuildTrial.METADATA,
        template: rebuildTrial.METADATA.path,
        path: rebuildTrial.path(query),
    });
}
exports.rebuildTrial = rebuildTrial;
(function (rebuildTrial) {
    rebuildTrial.METADATA = {
        method: "POST",
        path: "/shop/accounting/ledger-maintenance/rebuild-trial",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 201,
    };
    rebuildTrial.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/ledger-maintenance/rebuild-trial";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rebuildTrial || (exports.rebuildTrial = rebuildTrial = {}));
//# sourceMappingURL=index.js.map