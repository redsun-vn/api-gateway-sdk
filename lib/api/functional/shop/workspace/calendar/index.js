"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.rooms = exports.mine = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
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
        path: "/shop/workspace/calendar/mine",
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
        const location = "/shop/workspace/calendar/mine";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(mine || (exports.mine = mine = {}));
async function rooms(connection, query) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...rooms.METADATA,
        template: rooms.METADATA.path,
        path: rooms.path(query),
    });
}
exports.rooms = rooms;
(function (rooms) {
    rooms.METADATA = {
        method: "GET",
        path: "/shop/workspace/calendar/rooms",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    rooms.path = (query) => {
        const variables = new URLSearchParams();
        for (const [key, value] of Object.entries(query))
            if (undefined === value)
                continue;
            else if (Array.isArray(value))
                value.forEach((elem) => variables.append(key, String(elem)));
            else
                variables.set(key, String(value));
        const location = "/shop/workspace/calendar/rooms";
        return 0 === variables.size
            ? location
            : `${location}?${variables.toString()}`;
    };
})(rooms || (exports.rooms = rooms = {}));
//# sourceMappingURL=index.js.map