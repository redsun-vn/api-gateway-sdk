import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingBudget } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-budget.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export declare function template(connection: IConnection, query: template.Query): Promise<void>;
export declare namespace template {
    type Query = Resolved<IAccounting.IScopeQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/budgets/import/template";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: template.Query) => string;
}
export declare function $import(connection: IConnection, query: $import.Query): Promise<$import.Output>;
export declare namespace $import {
    type Query = Resolved<IAccountingBudget.IImportQuery>;
    type Output = Primitive<IResponse<IAccountingBudget.IImport>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/budgets/import";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: $import.Query) => string;
}
