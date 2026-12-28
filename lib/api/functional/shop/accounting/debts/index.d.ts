import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse, IQuery, IResponsePagination } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingDebt } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-debt.type";
import type { IDebt } from "../../../../../libs/shared/src/types/financial-service/debt/idebt";
export * as payment from "./payment";
export declare function rows(connection: IConnection, query: rows.Query): Promise<rows.Output>;
export declare namespace rows {
    type Query = Resolved<IAccountingDebt.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebt.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts/rows";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: rows.Query) => string;
}
export declare function summary(connection: IConnection, query: summary.Query): Promise<summary.Output>;
export declare namespace summary {
    type Query = Resolved<IAccountingDebt.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebt.ISummary>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts/summary";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: summary.Query) => string;
}
export declare function differences(connection: IConnection, query: differences.Query): Promise<differences.Output>;
export declare namespace differences {
    type Query = Resolved<IAccountingDebt.IQuery>;
    type Output = Primitive<IResponse<IAccountingDebt.IDifferences>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts/differences";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: differences.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingDebt.IQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function detail(connection: IConnection, id: string): Promise<detail.Output>;
export declare namespace detail {
    type Output = Primitive<IResponse<IAccountingDebt.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts/:id/detail";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function reverse(connection: IConnection, id: string, data: reverse.Input): Promise<reverse.Output>;
export declare namespace reverse {
    type Input = Resolved<IAccountingDebt.IReverse>;
    type Output = Primitive<IResponse<IAccountingDebt.IReversed>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/debts/:id/reverse";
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
    const path: (id: string) => string;
}
export declare function findAll(connection: IConnection, query: findAll.Query): Promise<findAll.Output>;
export declare namespace findAll {
    type Query = Resolved<IQuery>;
    type Output = Primitive<IResponse<IResponsePagination<IDebt.IResponse>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: findAll.Query) => string;
}
export declare function findOne(connection: IConnection, id: string): Promise<findOne.Output>;
export declare namespace findOne {
    type Output = Primitive<IResponse<IDebt.IResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/debts/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function create(connection: IConnection, query: create.Query, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IDebt.ICreate>;
    type Output = Primitive<IResponse<IDebt.IResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/debts";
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
export declare function update(connection: IConnection, id: string, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IDebt.IUpdate>;
    type Output = Primitive<IResponse<IDebt.IResponse>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/debts/:id";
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
    const path: (id: string) => string;
}
export declare function $delete(connection: IConnection, id: string): Promise<$delete.Output>;
export declare namespace $delete {
    type Output = Primitive<IResponse<false | true>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/accounting/debts/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
