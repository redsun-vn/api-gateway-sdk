import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { ICodeSequence } from "../../../../../../libs/shared/src/types/shop-service/icustom-data";
export declare function previewPattern(connection: IConnection, query: previewPattern.Query): Promise<previewPattern.Output>;
export declare namespace previewPattern {
    type Query = Resolved<ICodeSequence.IPreviewQuery>;
    type Output = Primitive<IResponse<ICodeSequence.IPreview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/settings/code-sequences/preview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: previewPattern.Query) => string;
}
export declare function previewStored(connection: IConnection, id: ICodeSequence.Id, query: previewStored.Query): Promise<previewStored.Output>;
export declare namespace previewStored {
    type Query = Resolved<ICodeSequence.IPreviewOfQuery>;
    type Output = Primitive<IResponse<ICodeSequence.IPreview>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/settings/code-sequences/:id/preview";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: ICodeSequence.Id, query: previewStored.Query) => string;
}
