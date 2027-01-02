import { IAccounting } from './accounting-common.type';
import { IAccountingFinancialStatement } from './accounting-financial-statement.type';
export declare namespace IAccountingCashFlow {
    interface ILine {
        code: string;
        type: string;
        name: string;
        activity: string;
        form_line: string | null;
    }
    interface ILineQuery extends IAccounting.IScopeQuery {
        type?: string;
    }
    interface IEntryQuery extends IAccountingFinancialStatement.IPeriodQuery {
        set?: string;
        group?: string;
        search?: string;
        sort?: string;
        order?: string;
        page?: string;
        page_size?: string;
    }
    interface IEntry {
        key: string;
        journal_entry_id: string | null;
        posting_date: string | null;
        document_no: string | null;
        description: string | null;
        partner_uuid: string | null;
        branch_id: string | null;
        counterpart_code: string | null;
        counterpart_name: string | null;
        cash_account?: string | null;
        type: string;
        amount: string | null;
        amount_hidden: boolean;
        is_payroll_group: boolean;
        line_code: string | null;
        form_line: string | null;
        is_cash_equivalent: boolean;
        can_be_cash_equivalent: boolean;
        can_open_source: boolean;
        source_kind: string | null;
        source_id: string | null;
    }
    interface IEntryList extends IAccounting.IPage {
        rows: IEntry[];
        counts: {
            unclassified: number;
            by_default: number;
            by_hand: number;
        };
        unclassified_amount: string | null;
        lines: ILine[];
        period_state: string;
        locked: {
            code: 'year_approved' | 'set_pending' | 'no_permission';
            period: string | null;
            staff_ids: string[];
        } | null;
        salary_viewers: string[];
    }
    interface ISave {
        choices: Array<{
            key: string;
            line_code: string | null;
        }>;
    }
    interface ISaved {
        changed: number;
        unclassified: number;
    }
    interface ICategoryChange {
        id: string;
        category_id: string;
        category_name: string;
        changed_by: string | null;
        changed_at: string;
        line_before: string | null;
        line_after: string | null;
    }
    interface ICategoryChangeQuery extends IAccounting.IPageQuery {
        type?: string;
    }
    interface ICategoryChangeList extends IAccounting.IPage {
        rows: ICategoryChange[];
    }
}
