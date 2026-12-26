import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function withdrawClose(connection: IConnection, id: string, query: withdrawClose.Query): Promise<withdrawClose.Output>;
export declare namespace withdrawClose {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/close/withdraw";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: withdrawClose.Query) => string;
}
