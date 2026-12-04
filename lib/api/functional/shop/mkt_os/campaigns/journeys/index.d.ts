import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IMktOsCampaign } from "../../../../../../libs/shared/src/types/crm-service/imkt-os-campaign";
export declare function attachJourney(connection: IConnection, id: number, body: attachJourney.Input): Promise<attachJourney.Output>;
export declare namespace attachJourney {
    type Input = Resolved<IMktOsCampaign.IJourneyAttachRequest>;
    type Output = Primitive<IResponse<IMktOsCampaign.IJourneyLinkResponse>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/mkt-os/campaigns/:id/journeys";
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
    const path: (id: number) => string;
}
export declare function detachJourney(connection: IConnection, id: number, runId: number): Promise<detachJourney.Output>;
export declare namespace detachJourney {
    type Output = Primitive<IResponse<IMktOsCampaign.IJourneyLinkResponse>>;
    const METADATA: {
        readonly method: "DELETE";
        readonly path: "/shop/mkt-os/campaigns/:id/journeys/:runId";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: number, runId: number) => string;
}
