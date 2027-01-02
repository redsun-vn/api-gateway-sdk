import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingPayrollPosting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-payroll-posting.type";
export declare function reconciliation(connection: IConnection, query: reconciliation.Query): Promise<reconciliation.Output>;
export declare namespace reconciliation {
    type Query = Resolved<IAccountingPayrollPosting.IQuery>;
    type Output = Primitive<IResponse<IAccountingPayrollPosting.IReconciliation>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/payroll-postings/reconciliation";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: reconciliation.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingPayrollPosting.IExportQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/payroll-postings/reconciliation/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
