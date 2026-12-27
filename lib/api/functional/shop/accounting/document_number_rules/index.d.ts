import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSetup } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-setup.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<Array<IAccountingSetup.INumberRuleRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/document-number-rules";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccountingSetup.INumberRuleHistoryQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/document-number-rules/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
export declare function preview(connection: IConnection, documentType: string, query: preview.Query): Promise<preview.Output>;
export declare namespace preview {
    type Query = Resolved<IAccountingSetup.INumberRulePreviewQuery>;
    type Output = Primitive<IResponse<IAccountingSetup.INumberRulePreview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/document-number-rules/:documentType/preview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (documentType: string, query: preview.Query) => string;
}
export declare function removeOfBranch(connection: IConnection, documentType: string, query: removeOfBranch.Query): Promise<removeOfBranch.Output>;
export declare namespace removeOfBranch {
    type Query = Resolved<IAccountingSetup.INumberRuleBranchQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/document-number-rules/:documentType";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (documentType: string, query: removeOfBranch.Query) => string;
}
export declare function save(connection: IConnection, documentType: string, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingSetup.INumberRuleSave>;
    type Output = Primitive<IResponse<IAccountingSetup.INumberRule>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/document-number-rules/:documentType";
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
    const path: (documentType: string, query: save.Query) => string;
}
