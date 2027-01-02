import type { IConnection, Resolved, Primitive } from "@nestia/fetcher";
import type { IResponse } from "../../../../../../libs/shared/src/types/common.type";
import type { IAccounting } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-common.type";
import type { IAccountingTaxDeclaration } from "../../../../../../libs/shared/src/types/financial-service/accounting/accounting-tax-declaration.type";
export declare function exportXml(connection: IConnection, id: string, query: exportXml.Query): Promise<exportXml.Output>;
export declare namespace exportXml {
    type Query = Resolved<IAccounting.IScopeQuery>;
    type Output = Primitive<IResponse<IAccountingTaxDeclaration.IXml>>;
    const METADATA: {
        readonly method: "GET";
        readonly path: "/shop/accounting/tax-declarations/:id/export-xml";
        readonly request: null;
        readonly response: {
            readonly type: "application/json";
            readonly encrypted: false;
        };
        readonly status: 200;
    };
    const path: (id: string, query: exportXml.Query) => string;
}
