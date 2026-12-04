import type { IConnection, Primitive, Resolved } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IDmsSettings } from "../../../../../../libs/shared/src/types/workspace-service/idms-settings";
export declare function getSettings(connection: IConnection): Promise<getSettings.Output>;
export declare namespace getSettings {
    type Output = Primitive<IResponse<IDmsSettings.IView>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/workspace/dms/settings";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: () => string;
}
export declare function updateSettings(connection: IConnection, body: updateSettings.Input): Promise<updateSettings.Output>;
export declare namespace updateSettings {
    type Input = Resolved<IDmsSettings.IUpdate>;
    type Output = Primitive<IResponse<IDmsSettings.IView>>;
    const METADATA: {
        readonly method: "PUT";
        readonly path: "/shop/workspace/dms/settings";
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
