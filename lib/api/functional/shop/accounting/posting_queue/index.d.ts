import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingPostingQueue } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-posting-queue.type";
export * as choose_account from "./choose_account";
export * as choose_opening_debt from "./choose_opening_debt";
export * as deferred_opening from "./deferred_opening";
export * as cancelled_card from "./cancelled_card";
export * as complete_handover from "./complete_handover";
export * as reject_receipt from "./reject_receipt";
export * as confirm_variance from "./confirm_variance";
export * as verify_source from "./verify_source";
export * as accept_receipt from "./accept_receipt";
export * as decide_excess from "./decide_excess";
export * as deposit_refunds from "./deposit_refunds";
export * as attachments from "./attachments";
export * as verification_report from "./verification_report";
export * as source_scopes from "./source_scopes";
export * as close from "./close";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IAccountingPostingQueue.IQuery>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IList>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-queue";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function detail(connection: IConnection, id: string, query: detail.Query): Promise<detail.Output>;
export declare namespace detail {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingPostingQueue.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/posting-queue/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: detail.Query) => string;
}
export declare function retry(connection: IConnection, id: string, query: retry.Query, data: retry.Input): Promise<retry.Output>;
export declare namespace retry {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IHandle>;
    type Output = Primitive<IResponse<Array<IAccountingPostingQueue.IRetried>>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/retry";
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
    const path: (id: string, query: retry.Query) => string;
}
export declare function acknowledge(connection: IConnection, id: string, query: acknowledge.Query, data: acknowledge.Input): Promise<acknowledge.Output>;
export declare namespace acknowledge {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IHandle>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/acknowledge";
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
    const path: (id: string, query: acknowledge.Query) => string;
}
export declare function unacknowledge(connection: IConnection, id: string, query: unacknowledge.Query, data: unacknowledge.Input): Promise<unacknowledge.Output>;
export declare namespace unacknowledge {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Input = Resolved<IAccountingPostingQueue.IHandle>;
    type Output = Primitive<IResponse<IAccounting.IDone>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/accounting/posting-queue/:id/unacknowledge";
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
    const path: (id: string, query: unacknowledge.Query) => string;
}
