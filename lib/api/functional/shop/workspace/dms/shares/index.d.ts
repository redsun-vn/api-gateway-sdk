import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsSharing } from "../../../../../../libs/shared/src/types/workspace-service/idms-sharing";
export * as rebuild_status from "./rebuild_status";
export declare function listShares(connection: IConnection, query: listShares.Query): Promise<listShares.Output>;
export declare namespace listShares {
    type Query = Resolved<IDmsSharing.IShareTarget>;
    type Output = Primitive<IResponse<Array<IDmsSharing.IShareRow>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/shares";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: listShares.Query) => string;
}
export declare function setShare(connection: IConnection, body: setShare.Input): Promise<setShare.Output>;
export declare namespace setShare {
    type Input = Resolved<IDmsSharing.ISetShare>;
    type Output = Primitive<IResponse<IDmsSharing.IShareResult>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/dms/shares";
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
    const path: () => string;
}
export declare function removeShare(connection: IConnection, query: removeShare.Query): Promise<removeShare.Output>;
export declare namespace removeShare {
    type Query = Resolved<IDmsSharing.IRemoveShareQuery>;
    type Output = Primitive<IResponse<IDmsSharing.IShareResult>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/shares";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: removeShare.Query) => string;
}
