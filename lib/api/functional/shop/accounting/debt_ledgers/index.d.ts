import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingDebtLedger } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt-ledger.type";
export * as confirmation_letters from "./confirmation_letters";
export declare function summary(connection: IConnection, query: summary.Query): Promise<summary.Output>;
export declare namespace summary {
    type Query = Resolved<IAccountingDebtLedger.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtLedger.ISummary>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-ledgers";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: summary.Query) => string;
}
export declare function partner(connection: IConnection, query: partner.Query): Promise<partner.Output>;
export declare namespace partner {
    type Query = Resolved<IAccountingDebtLedger.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtLedger.IPartnerBook>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-ledgers/partner";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: partner.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingDebtLedger.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-ledgers/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function print(connection: IConnection, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingDebtLedger.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtLedger.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-ledgers/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
export declare function differences(connection: IConnection, query: differences.Query): Promise<differences.Output>;
export declare namespace differences {
    type Query = Resolved<IAccountingDebtLedger.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebtLedger.IDifferences>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debt-ledgers/differences";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: differences.Query) => string;
}
