import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingLateArrival {
    interface IQuery extends IAccounting.IScopeQuery {
        origin?: string;
        posted?: string;
        type?: string;
        kind?: string;
        queue?: string;
        search?: string;
        sort?: string;
        order?: string;
    }
    interface IRow {
        id: string;
        document_type: string;
        document_id: string;
        document_no: string | null;
        document_date: string;
        kind: 'manual' | 'automatic';
        posted_period_code: string;
        posting_date: string;
        is_prior_year_correction: boolean;
        description: string | null;
        amount: string | null;
        amount_hidden: boolean;
        entry_id: string | null;
        queue_item: {
            id: string;
            status: 'open' | 'reviewed' | 'reissued';
        } | null;
    }
    interface IGroup {
        period_code: string;
        period_state: 'locked' | 'reopened';
        count: number;
        total: string | null;
        rows: IRow[];
    }
    interface IList {
        state: 'not_enabled' | 'ready';
        has_locked_period: boolean;
        groups: IGroup[];
        total: string | null;
        document_types: string[];
        year_not_filed: {
            year: string;
            count: number;
        } | null;
    }
}
