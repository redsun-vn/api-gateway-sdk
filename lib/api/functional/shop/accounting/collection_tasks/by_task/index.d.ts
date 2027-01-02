import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCollection } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-collection.type";
export declare function byTask(connection: IConnection, taskId: string): Promise<byTask.Output>;
export declare namespace byTask {
    type Output = Primitive<IResponse<IAccountingCollection.IDetail>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/collection-tasks/by-task/:taskId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (taskId: string) => string;
}
