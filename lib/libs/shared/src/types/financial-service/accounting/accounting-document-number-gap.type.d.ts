import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingDocumentNumberGap {
    interface IQuery extends IAccounting.IScopeQuery {
        period_id: string;
    }
    interface IRow {
        document_type: string;
        number: string;
        kind: 'missing' | 'cancelled' | 'skipped';
        reason: string | null;
        staff_id: string | null;
        at: string | null;
    }
}
