"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.byVoucher = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function byVoucher(connection, voucherId, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...byVoucher.METADATA,
        template: byVoucher.METADATA.path,
        path: byVoucher.path(voucherId, query),
    });
}
exports.byVoucher = byVoucher;
(function (byVoucher) {
    byVoucher.METADATA = {
        method: "GET",
        path: "/shop/accounting/fixed-assets/by-voucher/:voucherId",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    byVoucher.path = (voucherId, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/accounting/fixed-assets/by-voucher/${encodeURIComponent(voucherId?.toString() ?? "null")}`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(byVoucher || (exports.byVoucher = byVoucher = {}));
//# sourceMappingURL=index.js.map