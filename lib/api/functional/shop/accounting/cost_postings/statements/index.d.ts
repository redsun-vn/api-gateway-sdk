import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostStatement } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-statement.type";
export * as checks from "./checks";
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IAccountingCostStatement.IQuery>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/statements";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function findOne(connection: IConnection, id: string, query: findOne.Query): Promise<findOne.Output>;
export declare namespace findOne {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/statements/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: findOne.Query) => string;
}
export declare function build(connection: IConnection, query: build.Query, data: build.Input): Promise<build.Output>;
export declare namespace build {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostStatement.IBuild>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/cost-postings/statements";
        readonly request: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (query: build.Query) => string;
}
export declare function rebuild(connection: IConnection, id: string, query: rebuild.Query): Promise<rebuild.Output>;
export declare namespace rebuild {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IResult>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/cost-postings/statements/:id/rebuild";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 201;
    };
    const path: (id: string, query: rebuild.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.INote>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cost-postings/statements/:id/approve";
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
    const path: (id: string, query: approve.Query) => string;
}
export declare function reject(connection: IConnection, id: string, query: reject.Query, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccountingCostStatement.IResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/cost-postings/statements/:id/reject";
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
    const path: (id: string, query: reject.Query) => string;
}
