import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingFinancialStatement } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-financial-statement.type";
import type { IAccountingStatementSet } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-statement-set.type";
export * as $export from "./$export";
export * as tax_filing_file from "./tax_filing_file";
export * as reports from "./reports";
export * as notes from "./notes";
export * as restricted_cash from "./restricted_cash";
export * as prior_year from "./prior_year";
export * as edit_again from "./edit_again";
export declare function print(connection: IConnection, query: print.Query): Promise<print.Output>;
export declare namespace print {
    type Query = Resolved<IAccountingStatementSet.IPrintQuery>;
    type Output = Primitive<IResponse<IAccountingStatementSet.IPrint>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/print";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: print.Query) => string;
}
export declare function submit(connection: IConnection, id: string, query: submit.Query, data: submit.Input): Promise<submit.Output>;
export declare namespace submit {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/submit";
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
    const path: (id: string, query: submit.Query) => string;
}
export declare function apply(connection: IConnection, id: string, query: apply.Query, data: apply.Input): Promise<apply.Output>;
export declare namespace apply {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/apply";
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
    const path: (id: string, query: apply.Query) => string;
}
export declare function withdraw(connection: IConnection, id: string, query: withdraw.Query, data: withdraw.Input): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/withdraw";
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
    const path: (id: string, query: withdraw.Query) => string;
}
export declare function approve(connection: IConnection, id: string, query: approve.Query, data: approve.Input): Promise<approve.Output>;
export declare namespace approve {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/approve";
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
    type Input = Resolved<IAccountingStatementSet.IReject>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id/reject";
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
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IAccountingFinancialStatement.IPeriodQuery>;
    type Output = Primitive<IResponse<IAccountingStatementSet.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements";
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
    type Output = Primitive<IResponse<IAccountingStatementSet.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/financial-statements/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: findOne.Query) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ICreate>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/financial-statements";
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
export declare function update(connection: IConnection, id: string, query: update.Query, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.IUpdate>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/financial-statements/:id";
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
    const path: (id: string, query: update.Query) => string;
}
export declare function cancel(connection: IConnection, id: string, query: cancel.Query, data: cancel.Input): Promise<cancel.Output>;
export declare namespace cancel {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingStatementSet.ISeen>;
    type Output = Primitive<IResponse<IAccountingStatementSet.ISaved>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/financial-statements/:id";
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
    const path: (id: string, query: cancel.Query) => string;
}
