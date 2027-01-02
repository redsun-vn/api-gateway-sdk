import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingCostPosting {
    interface IQuery extends IAccounting.IPageQuery {
        branch_id?: string;
        warehouse_id?: string;
        type?: string;
        from?: string;
        to?: string;
        stock_mismatched?: string;
        search?: string;
        period?: string;
        statement_id?: string;
        component?: string;
        treatment?: string;
        cost_object_type?: string;
        cost_object_id?: string;
        group?: string;
        line?: string;
        unsettled_price?: string;
    }
    interface IRow {
        id: string;
        type: string;
        cost_component?: string | null;
        cost_treatment: string | null;
        source_document_no: string | null;
        origin_document_type: string | null;
        origin_document_id: string | null;
        cost_object_type: string | null;
        cost_object_id: string | null;
        cost_object_label: string | null;
        warehouse_id: string | null;
        warehouse_name: string | null;
        branch_id: string | null;
        business_at: string | null;
        accounting_date: string | null;
        booking_date: string | null;
        fiscal_period_code: string | null;
        original_period_code: string | null;
        is_period_adjustment: boolean;
        arrived_after_lock: boolean;
        valuation_state: string | null;
        stock_mismatched: boolean;
        value: string | null;
        item_name: string | null;
        quantity: string | null;
        received_at: string | null;
        entry_no: string | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        total_value?: string | null;
    }
    type IPart = 'queue' | 'intake';
    interface IIssueQuery extends IAccounting.IPageQuery {
        part?: IPart;
        status?: string;
        branch_id?: string;
        warehouse_id?: string;
        reason?: string;
        blocking?: string;
        source_service?: string;
        period_id?: string;
        search?: string;
        sort?: string;
        direction?: string;
    }
    interface IOneIssueQuery extends IAccounting.IScopeQuery {
        part?: IPart;
    }
    interface IIssue {
        id: string;
        part: IPart;
        legal_entity_id: string | null;
        branch_id: string | null;
        type: string;
        type_name: string | null;
        type_description: string | null;
        is_blocking: boolean;
        detail: string | null;
        status: string;
        business_date: string | null;
        document_no: string | null;
        source_kind: string | null;
        document_type: string | null;
        document_id: string | null;
        item_name: string | null;
        quantity: string | null;
        warehouse_id: string | null;
        warehouse_name: string | null;
        value: string | null;
        value_hidden: boolean;
        period_code: string | null;
        period_state: string | null;
        original_period_code: string | null;
        attempts: number | null;
        next_retry_at: string | null;
        source_service: string | null;
        resolution: string | null;
        resolved_by: string | null;
        resolved_at: string | null;
        note: string | null;
        reopened_reason: string | null;
        created_at: string;
        voucher: {
            id: string;
            voucher_no: string | null;
            status: string;
            kind: string | null;
        } | null;
        can_review: boolean;
        can_retry: boolean;
        can_write_voucher: boolean;
    }
    interface IIssueList extends IAccounting.IPage {
        ledger_state: string;
        rows: IIssue[];
        counts: {
            open: number;
            pending_approval: number;
            closed: number;
            all: number;
        };
        parts: {
            queue: number;
            intake: number;
        };
        blocking: number;
        intake_blocking?: number;
    }
    interface IIssueDetail extends IIssue {
        history: IAccounting.IHistoryRow[];
        handlers: string[];
    }
    interface IResolve extends IAccounting.INote {
        part: IPart;
        action: 'retry' | 'review';
        ids?: string[];
    }
    interface IResolved {
        results: Array<{
            id: string;
            document_no: string | null;
            outcome: 'closed' | 'open' | 'refused';
            message?: string | null;
        }>;
    }
}
