import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDepartmentCostMapping } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-department-cost-mapping.type";
export declare function saveMany(connection: IConnection, query: saveMany.Query, data: saveMany.Input): Promise<saveMany.Output>;
export declare namespace saveMany {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingDepartmentCostMapping.ISaveMany>;
    type Output = Primitive<IResponse<IAccountingDepartmentCostMapping.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/department-cost-mappings/bulk";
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
    const path: (query: saveMany.Query) => string;
}
