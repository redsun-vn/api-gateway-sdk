"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTransfer = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function createTransfer(connection, id, lineId, query, data) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...createTransfer.METADATA,
        template: createTransfer.METADATA.path,
        path: createTransfer.path(id, lineId, query),
    }, data);
}
exports.createTransfer = createTransfer;
(function (createTransfer) {
    createTransfer.METADATA = {
        method: "POST",
        path: "/shop/accounting/bank-statements/:id/lines/:lineId/draft-transfers",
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
    createTransfer.path = (id, lineId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/bank-statements/${encodeURIComponent(id?.toString() ?? "null")}/lines/${encodeURIComponent(lineId?.toString() ?? "null")}/draft-transfers`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(createTransfer || (exports.createTransfer = createTransfer = {}));
//# sourceMappingURL=index.js.map