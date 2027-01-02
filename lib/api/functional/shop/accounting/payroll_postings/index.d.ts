import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingPayrollPosting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-payroll-posting.type";
export * as reconciliation from "./reconciliation";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingPayrollPosting.IQuery>;
    type Output = Primitive<IResponse<IAccountingPayrollPosting.ISheets>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/payroll-postings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccountingPayrollPosting.IQuery>;
    type Output = Primitive<IResponse<IAccountingPayrollPosting.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/payroll-postings/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
