import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccountingChart } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-chart.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingRule } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-rule.type";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingChart.IDateQuery>;
    type Output = Primitive<IResponse<IAccountingPostingRule.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-rules";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function history(connection: IConnection, query: history.Query): Promise<history.Output>;
export declare namespace history {
    type Query = Resolved<IAccountingPostingRule.IHistoryQuery>;
    type Output = Primitive<IResponse<IAccounting.IChangeList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-rules/history";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: history.Query) => string;
}
export declare function $export(connection: IConnection, query: $export.Query): Promise<void>;
export declare namespace $export {
    type Query = Resolved<IAccountingChart.IDateQuery>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-rules/export";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: $export.Query) => string;
}
export declare function propose(connection: IConnection, id: string, query: propose.Query, data: propose.Input): Promise<propose.Output>;
export declare namespace propose {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingRule.IPropose | IAccountingPostingRule.IPropagate>;
    type Output = Primitive<IResponse<IAccountingPostingRule.IProposed | IAccounting.ICreated>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-rules/:id";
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
    const path: (id: string, query: propose.Query) => string;
}
export declare function confirm(connection: IConnection, id: string, query: confirm.Query, data: confirm.Input): Promise<confirm.Output>;
export declare namespace confirm {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingRule.IConfirm>;
    type Output = Primitive<IResponse<IAccountingPostingRule.IConfirmed>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-rules/:id/confirm";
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
    const path: (id: string, query: confirm.Query) => string;
}
export declare function withdraw(connection: IConnection, id: string, query: withdraw.Query): Promise<withdraw.Output>;
export declare namespace withdraw {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-rules/:id/withdraw";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: withdraw.Query) => string;
}
export declare function reject(connection: IConnection, id: string, query: reject.Query, data: reject.Input): Promise<reject.Output>;
export declare namespace reject {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccounting.IReason>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-rules/:id/reject";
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
