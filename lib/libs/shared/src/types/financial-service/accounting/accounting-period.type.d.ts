import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingPeriod {
    interface IPeriod {
        id: string;
        shop_id?: string;
        legal_entity_id: string;
        fiscal_year_id: string;
        period_code: string;
        period_no: number;
        name: string | null;
        start_date: string;
        end_date: string;
        state: 'open' | 'locking' | 'locked';
        lock_round: number;
        state_seq: string;
        current_lock_request_id: string | null;
        last_reopen_request_id: string | null;
        state_changed_at: string;
        state_changed_by: string | null;
        note: string | null;
        created_by: string;
        created_at: string;
        fiscal_year_code: string;
        fiscal_year_start_date: string;
        fiscal_year_end_date: string;
    }
    interface IPeriodRow extends IPeriod {
        reopened: boolean;
        pending_lock: {
            id: string;
            document_no: string;
            fiscal_period_id: string;
            status: string;
            requested_by: string;
            requested_at: string;
            request_note: string | null;
        } | null;
        pending_reopen: {
            id: string;
            document_no: string;
            fiscal_period_id: string;
            requested_by: string;
            requested_at: string;
            reason: string | null;
        } | null;
        lock_after: string | null;
        reopen_after: string | null;
    }
    interface IYear {
        id: string;
        code: string;
        name: string | null;
        start_date: string;
        end_date: string;
        prior_statements_issued_on: string | null;
        prior_statements_filed_on: string | null;
        waiting_documents: number;
    }
    interface IList {
        years: IYear[];
        periods: IPeriodRow[];
    }
    interface IDetail extends IPeriodRow, IAccounting.IApprovers {
        year?: IYear | null;
        history: Array<{
            action: string;
            from_state: string | null;
            to_state: string | null;
            actor_id: string | null;
            actor_kind: string;
            reason: string | null;
            occurred_at: string;
        }>;
    }
    interface IYearCreate {
        code: string;
        name?: string | null;
        start_date: string;
        end_date: string;
        periods?: Array<{
            period_code: string;
            name?: string | null;
            start_date: string;
            end_date: string;
        }>;
    }
    interface IUpdate {
        name?: string | null;
        note?: string | null;
        start_date?: string;
        end_date?: string;
    }
    interface IStatementDates {
        issued_on?: string | null;
        filed_on?: string | null;
    }
    interface IOptionalReason {
        reason?: string | null;
    }
    interface IReopenRequested extends IAccounting.IApprovers {
        request_uid: string;
        document_no: string;
    }
    interface IReopenQuery extends IAccounting.IPageQuery {
        fiscal_year_id?: string;
        period_id?: string;
        search?: string;
        awaiting_me?: string;
        status?: string;
    }
    interface IReopenEntriesQuery extends IAccounting.IScopeQuery {
        request_id?: string;
    }
    interface IReopenRequest {
        id: string;
        document_no: string;
        fiscal_period_id: string;
        period_code: string;
        status: string;
        reason: string;
        requested_by: string;
        requested_at: string;
        decided_by: string | null;
        decided_at: string | null;
        decision_note: string | null;
        reopened_lock_round: number;
        period_state: string;
        period_lock_round: number;
    }
    interface IReopenRequestDetail extends IReopenRequest, IAccounting.IApprovers {
    }
    interface IReopenList extends IAccounting.IPage {
        rows: IReopenRequest[];
        counts: Record<string, number>;
    }
    interface IReopenEntries {
        rows: Array<{
            id: string;
            entry_no: string;
            document_no: string | null;
            source_kind: string;
            source_id: string;
            business_type: string;
            entry_kind: string;
            created_by: string | null;
            created_at: string;
            is_payroll: boolean;
            request_id: string | null;
            amount: string | null;
            amount_hidden: boolean;
        }>;
        hidden: boolean;
    }
}
