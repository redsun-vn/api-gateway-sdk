export declare namespace IAccountingPeriodClose {
    type Source = 'inventory' | 'order' | 'hr';
    interface IStockGap {
        kind: 'mismatched' | 'offsetting' | 'pending_stocktake';
        branch_id: string | null;
        branch_name: string;
        amount: string | null;
        count: number;
        documents: string[];
    }
    interface IFinding {
        code: string;
        source: Source | null;
        branch_name: string | null;
        count: number | null;
        amount: string | null;
        refs: string[];
        record_id: string | null;
    }
    interface IAction {
        code: 'mark_done' | 'not_applicable' | 'undo' | 'bank_reconciled' | 'bank_confirm' | 'bank_self_confirm' | 'bank_reopen';
        locked: {
            code: string;
            staff_ids: string[];
        } | null;
    }
    interface IStep {
        id: string;
        no: number;
        status: 'todo' | 'in_progress' | 'done' | 'not_applicable';
        is_machine: boolean;
        checked_at: string | null;
        marked_by: string | null;
        marked_at: string | null;
        self_confirmed: boolean;
        reason: string | null;
        staff_ids: string[];
        is_mine: boolean;
        regressed: {
            at: string;
            reason: string | null;
        } | null;
        findings: IFinding[];
        figures: Array<{
            code: string;
            amount: string;
        }>;
        stock_gaps: IStockGap[];
        payslip_count: number | null;
        payroll: {
            salary: string;
            insurance: string;
            union: string;
            difference: string | null;
        } | null;
        excess: {
            count: number;
            amount: string | null;
        } | null;
        actions: IAction[];
    }
    interface IWarning {
        code: 'unclassified_cash' | 'non_blocking_queue' | 'sold_not_issued' | 'return_cost_other_month' | 'self_confirmed_bank' | 'prepaid_left' | 'cost_ledger_difference';
        count: number;
        amount: string | null;
    }
    interface IRunRef {
        id: string;
        voucher_no: string;
        runner_ids: string[];
    }
    interface ISnapshot {
        id: string;
        scope: 'month' | 'quarter' | 'year';
        period_code: string;
        version: number;
        saved_at: string;
        is_superseded: boolean;
        reports: string[];
    }
    interface IChecklist {
        period_id: string;
        period_code: string;
        done: number;
        due_date: string | null;
        overdue_days: number;
        sources: Array<{
            source: Source;
            published_until: string | null;
            waiting: number;
        }>;
        steps: IStep[];
        warnings: IWarning[];
        number_gap_count: number;
        lock_needs_approval: boolean;
        stale_run: IRunRef | null;
        late_arrival_count: number;
        snapshots: ISnapshot[] | null;
    }
    interface IMark {
        period_id: string;
        due_date: string | null;
        overdue_days: number;
        open_steps: number;
        late_arrival_count: number;
        has_stale_run: boolean;
    }
    interface IStepRole {
        step: number;
        role_id: string;
    }
    interface ISchedule {
        lock_day: number;
        step_due_day: number;
        step_roles: IStepRole[];
        updated_by: string | null;
        updated_at: string | null;
    }
    interface IOverview {
        marks: IMark[];
        schedule: ISchedule | null;
        default_step_roles: IStepRole[];
        roles: Array<{
            id: string;
            name: string;
            staff_ids: string[];
        }>;
        earliest_open: {
            id: string;
            code: string;
        } | null;
    }
    interface IScheduleSave {
        lock_day: number;
        step_due_day: number;
        step_roles: IStepRole[];
    }
    interface IComplete {
        kind: 'mark_done' | 'not_applicable' | 'bank_reconciled' | 'bank_confirm' | 'bank_self_confirm' | 'bank_reopen';
        reason?: string;
    }
    interface ITasksCreated {
        created: Array<{
            step: number;
            task_id: string;
            assignee_id: string;
        }>;
        skipped: Array<{
            step: number;
            reason: 'has_task' | 'finished' | 'nobody';
        }>;
    }
}
