import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ICrmTask } from "../../../../../libs/shared/src/types/crm-service/itask";
import type { IFinanceTask } from "../../../../../libs/shared/src/types/financial-service/accounting/accounting-work-task.type";
export * as subtasks from "./subtasks";
export * as attachments from "./attachments";
export * as comments from "./comments";
export * as by_staff from "./by_staff";
export * as of_records from "./of_records";
export * as assignees from "./assignees";
export declare function list(connection: IConnection, query: list.Query): Promise<list.Output>;
export declare namespace list {
    type Query = Resolved<IFinanceTask.IQuery>;
    type Output = Primitive<IResponse<Array<IFinanceTask.IRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: list.Query) => string;
}
export declare function counts(connection: IConnection): Promise<counts.Output>;
export declare namespace counts {
    type Output = Primitive<IResponse<ICrmTask.ICountsResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/counts";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function mine(connection: IConnection): Promise<mine.Output>;
export declare namespace mine {
    type Output = Primitive<IResponse<Array<IFinanceTask.IRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/mine";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function create(connection: IConnection, data: create.Input): Promise<create.Output>;
export declare namespace create {
    type Input = Resolved<IFinanceTask.ICreate>;
    type Output = Primitive<IResponse<IFinanceTask.IRow>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/finance/tasks";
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
    const path: () => string;
}
export declare function detail(connection: IConnection, id: number): Promise<detail.Output>;
export declare namespace detail {
    type Output = Primitive<IResponse<IFinanceTask.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/finance/tasks/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number) => string;
}
export declare function update(connection: IConnection, id: number, data: update.Input): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<IFinanceTask.IUpdate>;
    type Output = Primitive<IResponse<false | true>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/finance/tasks/:id";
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
    const path: (id: number) => string;
}
export declare function complete(connection: IConnection, id: number, data: complete.Input): Promise<complete.Output>;
export declare namespace complete {
    type Input = Resolved<IFinanceTask.IComplete>;
    type Output = Primitive<IResponse<IFinanceTask.IRow>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/finance/tasks/:id/complete";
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
    const path: (id: number) => string;
}
export declare function $delete(connection: IConnection, id: number): Promise<$delete.Output>;
export declare namespace $delete {
    type Output = Primitive<IResponse<false | true>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/finance/tasks/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number) => string;
}
