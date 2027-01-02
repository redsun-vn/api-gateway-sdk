import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccountingCollection } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-collection.type";
export declare function addContact(connection: IConnection, id: string, data: addContact.Input): Promise<addContact.Output>;
export declare namespace addContact {
    type Input = Resolved<IAccountingCollection.IContact>;
    type Output = Primitive<IResponse<IAccountingCollection.ISaved>>;
    const METADATA: {
        readonly method: "POST";
        readonly path: "/shop/accounting/collection-tasks/:id/contacts";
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
    const path: (id: string) => string;
}
