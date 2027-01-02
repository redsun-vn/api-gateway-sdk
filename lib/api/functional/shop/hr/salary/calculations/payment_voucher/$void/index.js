"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.voidSalary = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function voidSalary(connection, id, query, { reason }) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...voidSalary.METADATA,
        template: voidSalary.METADATA.path,
        path: voidSalary.path(id, query),
    }, { reason });
}
exports.voidSalary = voidSalary;
(function (voidSalary) {
    voidSalary.METADATA = {
        method: "PUT",
        path: "/shop/hr/salary/calculations/:id/payment-voucher/void",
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
    voidSalary.path = (id, query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = `/shop/hr/salary/calculations/${encodeURIComponent(id?.toString() ?? "null")}/payment-voucher/void`;
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(voidSalary || (exports.voidSalary = voidSalary = {}));
//# sourceMappingURL=index.js.map