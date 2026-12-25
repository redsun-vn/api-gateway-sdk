import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IQuery, IResponse, IResponsePagination } from "../../../../../../libs/shared/src/types/common.type";
import type { IPaymentTerm } from "../../../../../../libs/shared/src/types/financial-service/debt/ipayment-term";
export declare function findOptions(connection: IConnection, query: findOptions.Query): Promise<findOptions.Output>;
export declare namespace findOptions {
    type Query = Resolved<IQuery>;
    type Output = Primitive<IResponse<IResponsePagination<IPaymentTerm.IOption>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/payment-terms/options";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findOptions.Query) => string;
}
