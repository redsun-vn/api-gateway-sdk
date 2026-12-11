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
exports.issueWebhook = exports.webhookOf = exports.revoke = exports.regenerate = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.regenerate = __importStar(require("./regenerate"));
exports.revoke = __importStar(require("./revoke"));
async function webhookOf(connection, id) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...webhookOf.METADATA,
        template: webhookOf.METADATA.path,
        path: webhookOf.path(id),
    });
}
exports.webhookOf = webhookOf;
(function (webhookOf) {
    webhookOf.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/campaigns/:id/webhook",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    webhookOf.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/webhook`;
})(webhookOf || (exports.webhookOf = webhookOf = {}));
async function issueWebhook(connection, id, body) {
    return PlainFetcher_1.PlainFetcher.fetch({
        ...connection,
        headers: {
            ...connection.headers,
            "Content-Type": "application/json",
        },
    }, {
        ...issueWebhook.METADATA,
        template: issueWebhook.METADATA.path,
        path: issueWebhook.path(id),
    }, body);
}
exports.issueWebhook = issueWebhook;
(function (issueWebhook) {
    issueWebhook.METADATA = {
        method: "POST",
        path: "/shop/mkt-os/campaigns/:id/webhook",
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
    issueWebhook.path = (id) => `/shop/mkt-os/campaigns/${encodeURIComponent(id?.toString() ?? "null")}/webhook`;
})(issueWebhook || (exports.issueWebhook = issueWebhook = {}));
//# sourceMappingURL=index.js.map