import type { IConnection, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../libs/shared/src/types/common.type";
import type { ILegalEntity } from "../../../../../libs/shared/src/types/ilegal-entity";
export declare function setDefault(connection: IConnection, id: string): Promise<setDefault.Output>;
export declare namespace setDefault {
    type Output = Primitive<IResponse<ILegalEntity.IRecord>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/legal-entities/:id/default";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
