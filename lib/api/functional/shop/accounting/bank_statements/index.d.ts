import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingBankStatement } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-bank-statement.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
export * as original_file from "./original_file";
export * as lines from "./lines";
export * as reconciliation from "./reconciliation";
export * as quiet_days from "./quiet_days";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingBankStatement.IQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/bank-statements";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function preview(connection: IConnection, query: preview.Query): Promise<preview.Output>;
export declare namespace preview {
    type Query = Resolved<IAccountingBankStatement.IImportQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IPreview>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/bank-statements/preview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: preview.Query) => string;
}
export declare function $import(connection: IConnection, query: $import.Query): Promise<$import.Output>;
export declare namespace $import {
    type Query = Resolved<IAccountingBankStatement.IImportQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IImported>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/bank-statements";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: $import.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccountingBankStatement.IDetailQuery>;
    type Output = Primitive<IResponse<IAccountingBankStatement.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/bank-statements/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function remove(connection: IConnection, id: string, query: remove.Query): Promise<remove.Output>;
export declare namespace remove {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/bank-statements/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: remove.Query) => string;
}
