"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.snapshot = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function snapshot(connection, periodId, snapshotId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...snapshot.METADATA,
        template: snapshot.METADATA.path,
        path: snapshot.path(periodId, snapshotId, query),
    });
}
exports.snapshot = snapshot;
(function (snapshot) {
    snapshot.METADATA = {
        method: "GET",
        path: "/shop/accounting/period-closings/:periodId/snapshots/:snapshotId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    snapshot.path = (periodId, snapshotId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/period-closings/${encodeURIComponent(periodId?.toString() ?? "null")}/snapshots/${encodeURIComponent(snapshotId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(snapshot || (exports.snapshot = snapshot = {}));
//# sourceMappingURL=index.js.map