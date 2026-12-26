"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.enableTrial = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function enableTrial(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...enableTrial.METADATA,
        template: enableTrial.METADATA.path,
        path: enableTrial.path(query),
    });
}
exports.enableTrial = enableTrial;
(function (enableTrial) {
    enableTrial.METADATA = {
        method: "PUT",
        path: "/shop/accounting/ledger-state/enable-trial",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    enableTrial.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/accounting/ledger-state/enable-trial";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(enableTrial || (exports.enableTrial = enableTrial = {}));
//# sourceMappingURL=index.js.map