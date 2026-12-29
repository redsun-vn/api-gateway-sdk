import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostPosting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-posting.type";
export declare function issues(connection: IConnection, query: issues.Query): Promise<issues.Output>;
export declare namespace issues {
    type Query = Resolved<IAccountingCostPosting.IIssueQuery>;
    type Output = Primitive<IResponse<IAccountingCostPosting.IIssueList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/issues";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: issues.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingCostPosting.IIssueQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/issues/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function issue(connection: IConnection, id: string, query: issue.Query): Promise<issue.Output>;
export declare namespace issue {
    type Query = Resolved<IAccountingCostPosting.IOneIssueQuery>;
    type Output = Primitive<IResponse<IAccountingCostPosting.IIssueDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/issues/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: issue.Query) => string;
}
export declare function resolve(connection: IConnection, id: string, query: resolve.Query, data: resolve.Input): Promise<resolve.Output>;
export declare namespace resolve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostPosting.IResolve>;
    type Output = Primitive<IResponse<IAccountingCostPosting.IResolved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cost-postings/issues/:id/resolve";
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
    const path: (id: string, query: resolve.Query) => string;
}
