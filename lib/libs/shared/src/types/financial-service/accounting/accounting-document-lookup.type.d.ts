import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingDocumentLookup {
    interface IQuery extends IAccounting.IScopeQuery {
        number: string;
    }
    interface ILookup {
        result: 'found' | 'not_found' | 'no_permission';
        documents: Array<{
            type: string;
            id: string;
            number: string;
            legal_entity_id: string | null;
            path: string;
        }>;
    }
}
