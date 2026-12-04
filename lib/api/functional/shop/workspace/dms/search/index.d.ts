import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsSearch } from "../../../../../../libs/shared/src/types/workspace-service/idms-search";
export declare function search(connection: IConnection, query: search.Query): Promise<search.Output>;
export declare namespace search {
    type Query = Resolved<IDmsSearch.IQuery>;
    type Output = Primitive<IResponse<IDmsSearch.IResponse>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/search";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: search.Query) => string;
}
export declare function suggest(connection: IConnection, query: suggest.Query): Promise<suggest.Output>;
export declare namespace suggest {
    type Query = Resolved<IDmsSearch.ISuggestQuery>;
    type Output = Primitive<IResponse<IDmsSearch.ISuggestion>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/search/suggest";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (query: suggest.Query) => string;
}
