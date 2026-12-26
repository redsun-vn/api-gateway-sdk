import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function rejectClose(connection: IConnection, id: string, query: rejectClose.Query, data: rejectClose.Input): Promise<rejectClose.Output>;
export declare namespace rejectClose {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/close/reject";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: rejectClose.Query) => string;
}
