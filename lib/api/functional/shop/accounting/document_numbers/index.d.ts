import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingDocumentNumberGap } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-document-number-gap.type";
export declare function gaps(connection: IConnection, query: gaps.Query): Promise<gaps.Output>;
export declare namespace gaps {
    type Query = Resolved<IAccountingDocumentNumberGap.IQuery>;
    type Output = Primitive<IResponse<Array<IAccountingDocumentNumberGap.IRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/document-numbers/gaps";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: gaps.Query) => string;
}
