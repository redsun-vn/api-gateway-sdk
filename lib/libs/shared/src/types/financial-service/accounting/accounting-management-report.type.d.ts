import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingManagementReport {
    type Comparison = 'previous_period' | 'same_period_last_year';
    type RowCode = 'net_revenue' | 'cost_of_goods_sold' | 'gross_profit' | 'selling_expense' | 'admin_expense' | 'other_result' | 'net_result';
    interface IQuery extends IAccounting.IScopeQuery {
        period_type?: 'month' | 'quarter' | 'year';
        period: string;
        by?: string;
        col?: string;
        compare?: Comparison;
        department_ids?: string;
    }
    interface IDrillQuery extends IQuery {
        row: string;
        item: string;
        sub_item?: string;
    }
    interface INamed {
        code: string;
        name: string;
    }
    interface IColumn {
        key: string;
        kind: 'item' | 'unclassified' | 'no_figures';
        item: string;
        item_name: string | null;
        sub_item: string | null;
        sub_name: string | null;
    }
    interface ICell {
        amount: string | null;
        is_hidden: boolean;
    }
    interface IRow {
        code: RowCode;
        is_total: boolean;
        cells: ICell[];
        total: ICell;
        compare: ICell | null;
        change: ICell | null;
        change_percent: string | null;
    }
    interface IReport {
        period: {
            type: 'month' | 'quarter' | 'year';
            code: string;
            from: string;
            to: string;
            state: string;
        };
        dimension: INamed;
        sub_dimension: INamed | null;
        department_ids: string[];
        is_partial: boolean;
        is_empty: boolean;
        compare: {
            kind: Comparison;
            from: string;
            to: string;
            has_figures: boolean;
        } | null;
        columns: IColumn[];
        rows: IRow[];
        check: {
            state: 'match' | 'mismatch' | 'by_department' | 'by_branch';
            difference: string | null;
            can_rebuild: boolean;
            rebuilder_ids: string[];
        };
        salary_viewer_ids: string[];
    }
    interface IAnswer {
        state: 'not_enabled' | 'ready';
        is_unofficial: boolean;
        report: IReport | null;
    }
    interface IDepartmentQuery extends IAccounting.IScopeQuery {
        period_type?: 'month' | 'quarter' | 'year';
        period: string;
        branch_id?: string;
    }
    interface IDepartmentCost {
        department_id: string | null;
        department_name: string | null;
        amount: string | null;
        previous: string | null;
        change_percent: string | null;
        hidden_because: 'payroll' | 'related' | null;
    }
    interface IDepartmentAnswer {
        state: 'not_enabled' | 'ready';
        is_unofficial: boolean;
        report: {
            period: {
                code: string;
                from: string;
                to: string;
            };
            previous: {
                from: string;
                to: string;
            };
            rows: IDepartmentCost[];
            total: {
                amount: string | null;
                previous: string | null;
                change_percent: string | null;
                is_hidden: boolean;
            };
            salary_viewer_ids: string[];
        } | null;
    }
    interface ISheet extends IAnswer {
        header: IAccounting.IExportHeader;
        made_by: string;
        made_at: string;
    }
    interface IAllocatedPart {
        run_id: string;
        voucher_no: string;
        rule_name: string | null;
        amount: string | null;
    }
    interface IDrill {
        row: RowCode;
        amount: string;
        accounts: Array<{
            row: RowCode;
            account_id: string;
            account_code: string;
            name: string;
            amount: string;
        }>;
        received: IAllocatedPart[];
        moved_out: IAllocatedPart[];
        can_open_ledger: boolean;
        ledger_viewer_ids: string[];
    }
}
