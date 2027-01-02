import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ILegalEntity } from "../../../../../libs/shared/src/types/ilegal-entity";
export declare function findBranches(connection: IConnection, id: string): Promise<findBranches.Output>;
export declare namespace findBranches {
    type Output = Primitive<IResponse<Array<ILegalEntity.IBranchOfEntity>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/legal-entities/:id/branches";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function attachBranches(connection: IConnection, data: attachBranches.Input, id: string): Promise<attachBranches.Output>;
export declare namespace attachBranches {
    type Input = Resolved<ILegalEntity.IAttach>;
    type Output = Primitive<IResponse<Array<ILegalEntity.IAttachResult>>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/legal-entities/:id/branches";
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
