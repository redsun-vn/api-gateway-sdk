import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDepartmentCostMapping } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-department-cost-mapping.type";
export * as bulk from "./bulk";
export * as $default from "./$default";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingDepartmentCostMapping.IQuery>;
    type Output = Primitive<IResponse<IAccountingDepartmentCostMapping.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/department-cost-mappings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function history(connection: IConnection, id: string, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingDepartmentCostMapping.IHistory>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/department-cost-mappings/:departmentId/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: history.Query) => string;
}
export declare function save(connection: IConnection, id: string, query: save.Query, data: save.Input): Promise<save.Output>;
export declare namespace save {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDepartmentCostMapping.ISave>;
    type Output = Primitive<IResponse<IAccountingDepartmentCostMapping.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/department-cost-mappings/:departmentId";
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
    const path: (id: string, query: save.Query) => string;
}
