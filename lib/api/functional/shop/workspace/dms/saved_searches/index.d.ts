import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSearch } from "../../../../../../libs/shared/src/types/workspace-service/idms-search";
export declare function listSaved(connection: IConnection): Promise<listSaved.Output>;
export declare namespace listSaved {
    type Output = Primitive<IResponse<Array<IDmsSearch.ISavedSearch>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/saved-searches";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function createSaved(connection: IConnection, body: createSaved.Input): Promise<createSaved.Output>;
export declare namespace createSaved {
    type Input = Resolved<IDmsSearch.ISavedSearchInput>;
    type Output = Primitive<IResponse<IDmsSearch.ISavedSearch>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/workspace/dms/saved-searches";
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
export declare function updateSaved(connection: IConnection, id: IDmsCommon.Id, body: updateSaved.Input): Promise<updateSaved.Output>;
export declare namespace updateSaved {
    type Input = Resolved<Partial<IDmsSearch.ISavedSearchInput>>;
    type Output = Primitive<IResponse<IDmsSearch.ISavedSearch>>;
    const METADATA: {
        readonly method: "PATCH";
        readonly path: "/shop/workspace/dms/saved-searches/:id";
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
    const path: (id: IDmsCommon.Id) => string;
}
export declare function deleteSaved(connection: IConnection, id: IDmsCommon.Id): Promise<deleteSaved.Output>;
export declare namespace deleteSaved {
    type Output = Primitive<IResponse<IDmsSearch.IDeleted>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/workspace/dms/saved-searches/:id";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id) => string;
}
