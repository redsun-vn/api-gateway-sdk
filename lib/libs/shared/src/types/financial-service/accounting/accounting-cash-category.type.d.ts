import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingCashCategory {
    interface IQuery extends IAccounting.IPageQuery {
        type?: string;
        status?: string;
        search?: string;
        cash_flow_line?: string;
    }
    interface IRow {
        id: string;
        type: string;
        code: string | null;
        name: string;
        description: string | null;
        active: boolean;
        purpose: string | null;
        default_department_id: string | null;
        cash_flow_line_code?: string | null;
        cash_flow_line_locked?: boolean;
        used: boolean;
        accounts: Array<{
            legal_entity_id: string;
            ledger_account_id: string;
            account_code: string;
            account_name: string;
        }>;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        unclassified_count?: number;
    }
    interface IOptionQuery extends IAccounting.IScopeQuery {
        type?: string;
        posting_date?: string;
        keep?: string;
    }
    interface IOption {
        id: string;
        name: string;
        active: boolean;
        purpose: string | null;
        default_department_id: string | null;
        obligations: string[];
        account_code: string | null;
        needs_term: boolean;
        needs_department: boolean;
    }
    interface ISetActive {
        ids: string[];
        active: boolean;
    }
    interface IIds {
        ids: string[];
    }
    interface IChanged {
        ids: string[];
    }
    interface IRemoved {
        deleted_ids: string[];
        kept_ids: string[];
    }
}
