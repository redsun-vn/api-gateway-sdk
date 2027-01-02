import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDepartmentCostMapping } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-department-cost-mapping.type";
export declare function saveDefault(connection: IConnection, query: saveDefault.Query, data: saveDefault.Input): Promise<saveDefault.Output>;
export declare namespace saveDefault {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDepartmentCostMapping.ISaveDefault>;
    type Output = Primitive<IResponse<IAccountingDepartmentCostMapping.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/department-cost-mappings/default";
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
    const path: (query: saveDefault.Query) => string;
}
