import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPeriod } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-period.type";
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriod.IYearCreate>;
    type Output = Primitive<IResponse<Array<IAccountingPeriod.IPeriod>>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/fiscal-years";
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
export declare function setStatementDates(connection: IConnection, id: string, query: setStatementDates.Query, data: setStatementDates.Input): Promise<setStatementDates.Output>;
export declare namespace setStatementDates {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPeriod.IStatementDates>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/fiscal-years/:id";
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
    const path: (id: string, query: setStatementDates.Query) => string;
}
