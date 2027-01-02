import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingApproval } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-approval.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as batch from "./batch";
export * as approve from "./approve";
export * as reject from "./reject";
export * as cancel from "./cancel";
export declare function changes(connection: IConnection, query: changes.Query): Promise<changes.Output>;
export declare namespace changes {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<Array<IAccountingApproval.IPolicyChangeRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/approval-policies/change-requests";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: changes.Query) => string;
}
export declare function requestChange(connection: IConnection, query: requestChange.Query, data: requestChange.Input): Promise<requestChange.Output>;
export declare namespace requestChange {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingApproval.IPolicyChange>;
    type Output = Primitive<IResponse<IAccountingApproval.IPolicyChanged>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/approval-policies/change-requests";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: requestChange.Query) => string;
}
