import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingChart } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-chart.type";
export declare function legalEntities(connection: IConnection): Promise<legalEntities.Output>;
export declare namespace legalEntities {
    type Output = Primitive<IResponse<Array<IAccountingChart.ILegalEntityOption>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/choices/legal-entities";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
