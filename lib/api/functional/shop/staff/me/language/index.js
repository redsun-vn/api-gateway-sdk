"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.setMyLanguage = exports.getMyLanguage = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
async function getMyLanguage(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...getMyLanguage.METADATA,
        template: getMyLanguage.METADATA.path,
        path: getMyLanguage.path(),
    });
}
exports.getMyLanguage = getMyLanguage;
(function (getMyLanguage) {
    getMyLanguage.METADATA = {
        method: "GET",
        path: "/shop/staff/me/language",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    getMyLanguage.path = () => "/shop/staff/me/language";
})(getMyLanguage || (exports.getMyLanguage = getMyLanguage = {}));
async function setMyLanguage(connection, input) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...setMyLanguage.METADATA,
        template: setMyLanguage.METADATA.path,
        path: setMyLanguage.path(),
    }, input);
}
exports.setMyLanguage = setMyLanguage;
(function (setMyLanguage) {
    setMyLanguage.METADATA = {
        method: "PATCH",
        path: "/shop/staff/me/language",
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
    setMyLanguage.path = () => "/shop/staff/me/language";
})(setMyLanguage || (exports.setMyLanguage = setMyLanguage = {}));
//# sourceMappingURL=index.js.map