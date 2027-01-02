import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingCostExport } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-cost-export.type";
export * as downloads from "./downloads";
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingCostExport.ICreate>;
    type Output = Primitive<IResponse<IAccountingCostExport.IRun>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/cost-postings/exports";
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
    const path: (query: create.Query) => string;
}
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IAccountingCostExport.IQuery>;
    type Output = Primitive<IResponse<IAccountingCostExport.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/exports";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function download(connection: IConnection, id: string): Promise<download.Output>;
export declare namespace download {
    type Output = Primitive<IResponse<IAccountingCostExport.IFileLink>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/cost-postings/exports/:id/download";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
