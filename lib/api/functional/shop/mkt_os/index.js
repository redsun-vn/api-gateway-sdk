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
exports.daily = exports.social = exports.ads = exports.suggestions = exports.subscriber_fields = exports.subscriber_lists = exports.subscribers = exports.subscriber_imports = exports.subscriber_bulk_jobs = exports.unsubscribes = exports.channels = exports.settings = exports.entitlement = exports.reports = exports.optimization_suggestions = exports.approvals = exports.records = exports.email_layouts = exports.email = exports.runs = exports.brand_profile = exports.audiences = exports.market = exports.campaign_kinds = exports.marketing_campaigns = exports.campaigns = void 0;
const PlainFetcher_1 = require("@nestia/fetcher/lib/PlainFetcher");
exports.campaigns = __importStar(require("./campaigns"));
exports.marketing_campaigns = __importStar(require("./marketing_campaigns"));
exports.campaign_kinds = __importStar(require("./campaign_kinds"));
exports.market = __importStar(require("./market"));
exports.audiences = __importStar(require("./audiences"));
exports.brand_profile = __importStar(require("./brand_profile"));
exports.runs = __importStar(require("./runs"));
exports.email = __importStar(require("./email"));
exports.email_layouts = __importStar(require("./email_layouts"));
exports.records = __importStar(require("./records"));
exports.approvals = __importStar(require("./approvals"));
exports.optimization_suggestions = __importStar(require("./optimization_suggestions"));
exports.reports = __importStar(require("./reports"));
exports.entitlement = __importStar(require("./entitlement"));
exports.settings = __importStar(require("./settings"));
exports.channels = __importStar(require("./channels"));
exports.unsubscribes = __importStar(require("./unsubscribes"));
exports.subscriber_bulk_jobs = __importStar(require("./subscriber_bulk_jobs"));
exports.subscriber_imports = __importStar(require("./subscriber_imports"));
exports.subscribers = __importStar(require("./subscribers"));
exports.subscriber_lists = __importStar(require("./subscriber_lists"));
exports.subscriber_fields = __importStar(require("./subscriber_fields"));
exports.suggestions = __importStar(require("./suggestions"));
exports.ads = __importStar(require("./ads"));
exports.social = __importStar(require("./social"));
async function daily(connection) {
    return PlainFetcher_1.PlainFetcher.fetch(connection, {
        ...daily.METADATA,
        template: daily.METADATA.path,
        path: daily.path(),
    });
}
exports.daily = daily;
(function (daily) {
    daily.METADATA = {
        method: "GET",
        path: "/shop/mkt-os/daily",
        request: null,
        response: {
            type: "application/json",
            encrypted: false,
        },
        status: 200,
    };
    daily.path = () => "/shop/mkt-os/daily";
})(daily || (exports.daily = daily = {}));
//# sourceMappingURL=index.js.map