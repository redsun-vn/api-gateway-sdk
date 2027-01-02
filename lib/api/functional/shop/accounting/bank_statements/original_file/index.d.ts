import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function open(connection: IConnection, id: string, query: open.Query): Promise<open.Output>;
export declare namespace open {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IAttachmentLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/bank-statements/:id/original-file";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: open.Query) => string;
}
