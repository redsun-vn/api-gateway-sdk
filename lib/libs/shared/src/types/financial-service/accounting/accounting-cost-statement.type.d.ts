import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingCostStatement {
    interface IQuery extends IAccounting.IPageQuery {
        period?: string;
        purpose?: string;
        status?: string;
    }
    interface IRow {
        id: string;
        document_no: string;
        version_no: number;
        period_code: string;
        purpose: string;
        lock_round: number | null;
        status: string;
        total_new_input_amount: string | null;
        period_expense_amount: string | null;
        reconciliation_state: string;
        approval_state: string;
        is_self_approval: boolean;
        built_by: string | null;
        built_at: string | null;
        started_at: string;
        amounts_hidden: boolean;
    }
    interface IBuilding {
        id: string;
        document_no: string;
        period_code: string;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        has_approval: boolean;
        building: IBuilding | null;
        unofficial: boolean;
        actions: {
            build: boolean;
        };
    }
    interface IBuild {
        period_code: string;
    }
    interface IExplainCheck {
        explanation: string;
    }
    interface IResult {
        id: string;
        document_no: string;
        version_no: number;
        period_code: string;
        status: string;
        failure_reason: string | null;
    }
    interface IComponent {
        cost_component: string;
        amount: string | null;
    }
    interface IObject {
        cost_object_type: string;
        cost_object_id: string;
        cost_object_label: string | null;
        amount: string | null;
        gross_amount: string | null;
    }
    interface ICheck {
        id: string;
        participant_code: string;
        cost_posting_type: string;
        line_kind: string;
        declared_count: number | null;
        declared_amount: string | null;
        declared_intra_period_amount: string | null;
        received_count: number;
        received_amount: string | null;
        received_intra_period_amount: string | null;
        difference_count: number;
        difference_amount: string | null;
        result: string;
        explanation: string | null;
        explained_by: string | null;
        explained_at: string | null;
        amounts_hidden: boolean;
    }
    interface IHistoryRow {
        id: string;
        action: string;
        actor_id: string | null;
        at: string;
        reason: string | null;
        on_behalf_of: string | null;
        delegation_no: string | null;
    }
    interface IDetail extends IRow {
        fiscal_period_id: string;
        period_state: string;
        unofficial: boolean;
        failure_reason: string | null;
        posting_count: number;
        provisional_posting_count: number;
        ledger: {
            generation: number | null;
            cutover_state: string | null;
            display_source: string | null;
            coverage: string;
        };
        by_component: IComponent[];
        by_object: IObject[];
        figures: {
            period_expense_amount: string | null;
            cost_of_sales_amount: string;
            late_arrival_count: number;
            late_arrival_amount: string | null;
        };
        checks: ICheck[];
        salary_viewer_ids: string[];
        explainer_ids: string[];
        approval: {
            approver_ids: string[];
            requested_by: string | null;
            level_no: number | null;
            total_levels: number | null;
            approved_by: string | null;
            approved_at: string | null;
            rejected_by: string | null;
            rejected_at: string | null;
            reject_reason: string | null;
        };
        actions: {
            approve: boolean;
            reject: boolean;
            explain: boolean;
            rebuild: boolean;
            export: boolean;
        };
        history: IHistoryRow[];
    }
    interface ISummary {
        id: string;
        document_no: string;
        version_no: number;
        status: string;
        reconciliation_state: string;
        approval_state: string;
        open_differences: number;
    }
}
