"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.voidAdvance = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function voidAdvance(connection, id, query, { reason }) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...voidAdvance.METADATA,
        template: voidAdvance.METADATA.path,
        path: voidAdvance.path(id, query),
    }, { reason });
}
exports.voidAdvance = voidAdvance;
(function (voidAdvance) {
    voidAdvance.METADATA = {
        method: "PUT",
        path: "/shop/hr/salary/advances/:id/payment-voucher/void",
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
    voidAdvance.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/hr/salary/advances/${encodeURIComponent(id?.toString() ?? "null")}/payment-voucher/void`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(voidAdvance || (exports.voidAdvance = voidAdvance = {}));
//# sourceMappingURL=index.js.map