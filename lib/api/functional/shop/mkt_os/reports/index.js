"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.records = exports.periods = exports.company = exports.staff = exports.mine = exports.access = exports.goals = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.goals = __importStar(require("./goals"));
async function access(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...access.METADATA,
        template: access.METADATA.path,
        path: access.path(),
    });
}
exports.access = access;
(function (access) {
    access.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/access",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    access.path = () => "/shop/mkt-os/reports/access";
})(access || (exports.access = access = {}));
async function mine(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...mine.METADATA,
        template: mine.METADATA.path,
        path: mine.path(query),
    });
}
exports.mine = mine;
(function (mine) {
    mine.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/mine",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    mine.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/reports/mine";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(mine || (exports.mine = mine = {}));
async function staff(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...staff.METADATA,
        template: staff.METADATA.path,
        path: staff.path(query),
    });
}
exports.staff = staff;
(function (staff) {
    staff.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/staff",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    staff.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/reports/staff";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(staff || (exports.staff = staff = {}));
async function company(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...company.METADATA,
        template: company.METADATA.path,
        path: company.path(query),
    });
}
exports.company = company;
(function (company) {
    company.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/company",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    company.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/reports/company";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(company || (exports.company = company = {}));
async function periods(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...periods.METADATA,
        template: periods.METADATA.path,
        path: periods.path(query),
    });
}
exports.periods = periods;
(function (periods) {
    periods.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/periods",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    periods.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/reports/periods";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(periods || (exports.periods = periods = {}));
async function records(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...records.METADATA,
        template: records.METADATA.path,
        path: records.path(query),
    });
}
exports.records = records;
(function (records) {
    records.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/reports/records",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    records.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/mkt-os/reports/records";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(records || (exports.records = records = {}));
//# sourceMappingURL=index.js.map