import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../libs/shared/src/types/common.type";
import type { ILegalEntity } from "../../../../libs/shared/src/types/ilegal-entity";
export * as branches from "./branches";
export * as $default from "./$default";
export declare function findAll(connection: IConnection): Promise<findAll.Output>;
export declare namespace findAll {
    type Output = Primitive<IResponse<Array<ILegalEntity.IResponse>>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/legal-entities";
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
    type Input = Resolved<ILegalEntity.ISave>;
    type Output = Primitive<IResponse<ILegalEntity.IRecord>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/legal-entities";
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
export declare function update(connection: IConnection, data: update.Input, id: string): Promise<update.Output>;
export declare namespace update {
    type Input = Resolved<ILegalEntity.IUpdate>;
    type Output = Primitive<IResponse<ILegalEntity.IRecord>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/legal-entities/:id";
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
export declare function activate(connection: IConnection, id: string): Promise<activate.Output>;
export declare namespace activate {
    type Output = Primitive<IResponse<ILegalEntity.IRecord>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/legal-entities/:id/activate";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
export declare function deactivate(connection: IConnection, id: string): Promise<deactivate.Output>;
export declare namespace deactivate {
    type Output = Primitive<IResponse<ILegalEntity.IRecord>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/legal-entities/:id/deactivate";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string) => string;
}
