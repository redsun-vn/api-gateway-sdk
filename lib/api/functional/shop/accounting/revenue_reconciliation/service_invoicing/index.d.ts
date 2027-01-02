import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingSalesRevenue } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-sales-revenue.type";
export declare function findServiceInvoicing(connection: IConnection, query: findServiceInvoicing.Query): Promise<findServiceInvoicing.Output>;
export declare namespace findServiceInvoicing {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingSalesRevenue.IServiceInvoicingDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/revenue-reconciliation/service-invoicing";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findServiceInvoicing.Query) => string;
}
export declare function saveServiceInvoicing(connection: IConnection, query: saveServiceInvoicing.Query, data: saveServiceInvoicing.Input): Promise<saveServiceInvoicing.Output>;
export declare namespace saveServiceInvoicing {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingSalesRevenue.IServiceInvoicing>;
    type Output = Primitive<IResponse<IAccountingSalesRevenue.IServiceInvoicing>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/revenue-reconciliation/service-invoicing";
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
    const path: (query: saveServiceInvoicing.Query) => string;
}
