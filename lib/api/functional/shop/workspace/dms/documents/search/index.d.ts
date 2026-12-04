import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../../libs/shared/src/types/common.type";
import type { IDmsCommon } from "../../../../../../../libs/shared/src/types/workspace-service/idms-common";
import type { IDmsSearch } from "../../../../../../../libs/shared/src/types/workspace-service/idms-search";
export declare function inDocument(connection: IConnection, id: IDmsCommon.Id, query: inDocument.Query): Promise<inDocument.Output>;
export declare namespace inDocument {
    type Query = Resolved<IDmsSearch.IInDocumentQuery>;
    type Output = Primitive<IResponse<IDmsSearch.IInDocument>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/documents/:id/search";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: IDmsCommon.Id, query: inDocument.Query) => string;
}
