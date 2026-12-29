import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ITax } from "../../../../../libs/shared/src/types/product-service/itax";
export declare function addPeriod(connection: IConnection, id: string, input: addPeriod.Input): Promise<addPeriod.Output>;
export declare namespace addPeriod {
    type Input = Resolved<ITax.ICreateTaxPeriod>;
    type Output = Primitive<IResponse<ITax.IDetailTaxResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/taxes/:id/periods";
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
    const path: (id: string) => string;
}
export declare function removePeriod(connection: IConnection, id: string, periodId: string): Promise<removePeriod.Output>;
export declare namespace removePeriod {
    type Output = Primitive<IResponse<ITax.IDetailTaxResponse>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/taxes/:id/periods/:periodId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, periodId: string) => string;
}
