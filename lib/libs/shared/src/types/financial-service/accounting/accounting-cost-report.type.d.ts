import { IAccounting } from './accounting-common.type';
export interface IAccountingCostSource {
    id: string;
    document_no: string;
    version_no: number;
    status: string;
}
export declare namespace IAccountingCostSheet {
    interface IQuery extends IAccounting.IScopeQuery {
        period?: string;
        cost_object_type?: string;
        search?: string;
    }
    interface IRow {
        cost_object_type: string;
        cost_object_id: string;
        cost_object_label: string | null;
        opening_wip: string | null;
        material: string | null;
        labor: string | null;
        overhead: string | null;
        subcontract: string | null;
        total_input: string | null;
        finished_goods: string | null;
        period_expense: string | null;
        closing_wip: string | null;
        ledger_wip: string | null;
        output_quantity: string | null;
        unit_cost: string | null;
        amounts_hidden: boolean;
    }
    interface ITotal {
        material: string | null;
        labor: string | null;
        overhead: string | null;
        subcontract: string | null;
        total_input: string | null;
        finished_goods: string | null;
        period_expense: string | null;
        ledger_wip: string | null;
    }
    interface ISheet {
        period_code: string;
        period_state: string;
        has_ledger: boolean;
        unofficial: boolean;
        statement: IAccountingCostSource | null;
        has_rows: boolean;
        rows: IRow[];
        total: ITotal;
        provisional_posting_count: number;
        amounts_hidden: boolean;
        salary_viewer_ids: string[];
    }
}
export declare namespace IAccountingCostReconciliation {
    interface IQuery extends IAccounting.IScopeQuery {
        period?: string;
    }
    interface IRow {
        id: string;
        section: string;
        part: string;
        ledger_amount: string | null;
        source_amount: string | null;
        difference_amount: string | null;
        result: string;
        explanation: string | null;
        explained_by: string | null;
        explained_at: string | null;
        has_explanations?: boolean;
        amounts_hidden: boolean;
    }
    interface IReport {
        has_ledger: boolean;
        unofficial: boolean;
        period_code: string | null;
        period_state: string | null;
        statement: IAccountingCostSource | null;
        cost_of_sales_account: string | null;
        rows: IRow[];
        counts: {
            open: number;
            explained: number;
            matched: number;
        };
        has_unfinished_source: boolean;
        amounts_hidden: boolean;
        salary_viewer_ids: string[];
        explainer_ids: string[];
        actions: {
            explain: boolean;
        };
    }
    interface IExplain {
        period_code: string;
        explanation: string;
    }
    interface IExplained {
        id: string;
        period_code: string;
    }
    interface IEntry {
        entry_id: string;
        entry_no: string;
        posting_date: string;
        document_no: string | null;
        description: string | null;
        is_manual: boolean;
        account_code: string;
        account_name: string;
        amount: string | null;
    }
    interface IEntryList {
        rows: IEntry[];
        total: string | null;
    }
    interface IExplanation {
        id: string;
        explanation: string;
        explained_by: string;
        explained_at: string;
        difference_amount: string | null;
        is_current: boolean;
    }
}
