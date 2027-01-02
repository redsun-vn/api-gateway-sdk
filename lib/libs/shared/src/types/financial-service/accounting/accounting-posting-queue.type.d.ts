import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingPostingQueue {
    export interface IQuery extends IAccounting.IPageQuery {
        branch_id?: string;
        department_id?: string;
        reason?: string;
        source?: string;
        search?: string;
        from?: string;
        to?: string;
        period_id?: string;
        blocking?: string;
        reopened?: string;
        has_voucher?: string;
        awaiting_me?: string;
        handler?: string;
        status?: string;
        open_periods?: string;
        business_type?: string;
        debt?: string;
        deducted?: string;
        debt_kind?: string;
        lodging_close?: string;
    }
    export interface IAccountChoice {
        ledger_account_id: string;
        partner_uuid?: string | null;
        department_id?: string | null;
        dimensions?: Record<string, any>;
    }
    export interface IOpeningDebtChoice {
        debt_id: string;
        lines: Array<{
            debt_id: string;
            amount: string;
        }>;
    }
    export interface IDeferredOpeningAnswer {
        answer: 'new_ledger' | 'this_year' | 'prior_year';
        sold_year?: number | null;
        reason?: string | null;
    }
    export interface IDeferredOpeningAnswered {
        outcome: 'opened' | 'waiting_approval';
        contract_id: string;
        contract_no: string | null;
    }
    export interface ICancelledCardChoice {
        way: 'recognize' | 'resume';
        reason: string;
    }
    export interface ICancelledCardSettled {
        outcome: 'waiting_approval' | 'resumed';
        contract_id: string;
        contract_no: string | null;
    }
    export interface IChosen {
        outcome: string;
        waiting?: number;
    }
    export interface IOpeningDebt {
        claims: Array<{
            debt_id: string;
            document_no: string | null;
            partner_uuid: string | null;
            side: string;
            amount: string;
        }>;
        options: Array<{
            debt_id: string;
            document_no: string | null;
            opening_amount: string;
            remaining: string;
        }>;
    }
    export interface IHandover {
        debt_id: string | null;
        total_amount: string;
        tax_amount?: string | null;
        supplier_invoice_no: string | null;
        supplier_invoice_date: string | null;
    }
    export interface IHandoverTax {
        tax_amount: string;
        supplier_invoice_no?: string | null;
        supplier_invoice_date?: string | null;
    }
    export interface IManualDebt {
        id: string;
        name: string | null;
        side: string;
        item_kind: string;
        partner_uuid: string | null;
        created_by_staff: string | null;
        is_own: boolean;
    }
    export interface IHandle extends IAccounting.INote {
        ids?: string[];
    }
    export interface ISourceDecision {
        note?: string | null;
        reason?: string | null;
        amount?: string | null;
        branch_id?: string | null;
        partner_id?: string | null;
        money_source_id?: string | null;
    }
    export interface ISourceVerified {
        voucher_id: string | null;
        document_status: string | null;
    }
    export interface IExcessDecision {
        choice: 'refund' | 'keep';
    }
    export interface IExcessDecided {
        receipt_id: string;
        payment_id: string | null;
    }
    export interface IDepositRefund {
        amount?: string | null;
    }
    export interface IDepositRefundDrafted {
        voucher_id: string;
    }
    export interface IVerificationQuery extends IAccounting.IScopeQuery {
        day?: string;
    }
    export interface IVerified {
        id: string;
        voucher_no: string;
        source_kind: string | null;
        amount: string;
        actor_id: string | null;
        occurred_at: string;
        reason: string | null;
        files: number;
        queue_id: string | null;
    }
    export interface IVerificationReport {
        day: string;
        verified: IVerified[];
        not_accepted: IVerified[];
        accepted_again: IVerified[];
        waiting: Array<{
            source_kind: string | null;
            count: number;
            amount: string;
            over_one_day: number;
        }>;
    }
    export interface ISourceCheck {
        voucher_id: string | null;
        voucher_no?: string | null;
        voucher_type: string;
        document_status?: string | null;
        source_kind: string | null;
        source_ref: string | null;
        deposit_id?: string | null;
        amount: string | null;
        branch_id: string | null;
        partner_uuid: string | null;
        partner_name?: string | null;
        money_source_id?: string | null;
        verify_note?: string | null;
        verified_by?: string | null;
        verified_at?: string | null;
        not_accepted_by?: string | null;
        not_accepted_at?: string | null;
        not_accept_reason?: string | null;
        money_kind: string | null;
        payment_code: string | null;
        order_id: string | null;
        debt_id: string | null;
        deposit: {
            id: string;
            code: string;
            kind?: string | null;
            target_type?: string | null;
            target_id?: string | null;
        } | null;
        announced_amount: string | null;
        answered_amount: string | null;
        due_amount: string | null;
        excess_amount: string | null;
        check: string | null;
        checked_at: string | null;
    }
    export interface IShiftCount {
        count_no: string;
        shift_id: string | null;
        cashier_id: string | null;
        start_at: string | null;
        stop_at: string | null;
        closed_note: string | null;
        opening: string | null;
        receipts: string | null;
        payments: string | null;
        vouchers: number | null;
        changed_vouchers: number | null;
        expected: string;
        counted: string;
        difference: string;
    }
    interface IVoucher {
        id: string;
        voucher_no: string;
        status: string;
        kind?: string;
    }
    interface IBase {
        id: string;
        shop_id: string;
        legal_entity_id: string;
        branch_id: string | null;
        source_kind: string;
        source_id: string;
        source_no: string | null;
        source_group: string;
        business_type: string;
        posting_date: string;
        reason_code: string;
        reason_detail: string | null;
        status: string;
        attempts: number;
        amount: string | null;
        is_payroll: boolean;
        journal_entry_id: string | null;
        close_requested_by: string | null;
        closed_by: string | null;
        closed_at: string | null;
        reopened_reason: string | null;
        created_at: string;
        reason_name: string;
        blocks_period_lock: boolean;
        can_acknowledge: boolean;
        voucher: IVoucher | null;
        amount_hidden: boolean;
        period_code: string | null;
        period_state: string | null;
        voucher_type: string | null;
        document_type?: string | null;
        document_id?: string | null;
        can_open_source: boolean;
    }
    export interface IRow extends IBase {
        can_handle: boolean;
        waiting_for: string[] | null;
        refund_left?: string | null;
    }
    export interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: Record<string, number>;
        reasons: Array<{
            code: string;
            name: string;
            count: number;
        }>;
        partners_unavailable?: boolean;
    }
    export interface ISuggestion {
        posting_queue_id: string | null;
        posting_date: string;
        branch_id: string | null;
        amount: string | null;
        partner_uuid: string | null;
        description: string | null;
        lines: Array<{
            ledger_account_id: string | null;
            account_code: string | null;
            debit: string;
            credit: string;
            description: string | null;
            branch_id: string | null;
            department_id: string | null;
            partner_uuid: string | null;
            dimensions: Record<string, any>;
        }>;
    }
    export interface IDecisionDraft extends ISuggestion {
        way: string;
        is_increase: boolean;
        returned_cost: string | null;
    }
    export interface IWaitingRule {
        rule_code: string;
        account_code: string | null;
    }
    export interface IDetail extends IBase {
        source_version: number;
        entry_part: string;
        close_reason: string | null;
        updated_at: string;
        reason_description: string;
        partner_uuid: string | null;
        handlers: string[];
        approvers: string[];
        close_approvers: string[];
        can: {
            retry: boolean;
            acknowledge: boolean;
            unacknowledge: boolean;
            close: boolean;
            decide_close: boolean;
            create_voucher: boolean;
            confirm_variance?: boolean;
            verify?: boolean;
            not_accept?: boolean;
            accept_again?: boolean;
            decide_excess?: boolean;
            refund_deposit?: boolean;
            choose_account?: boolean;
            choose_opening_debt?: boolean;
            declare_item_tax?: boolean;
            complete_handover?: boolean;
        };
        handover?: IHandover | null;
        opening_debt?: IOpeningDebt | null;
        manual_debt?: IManualDebt | null;
        own_shift?: boolean;
        source_check?: ISourceCheck | null;
        refund_left?: string | null;
        deposit_status?: string | null;
        shift?: IShiftCount | null;
        attachments: IAccounting.IAttachment[];
        suggestion: ISuggestion | null;
        decision_drafts?: IDecisionDraft[] | null;
        waiting_rule?: IWaitingRule | null;
        history: IAccounting.IHistoryRow[];
    }
    export interface IRetried {
        id: string;
        source_no: string | null;
        outcome: string;
        reason_code: string | null;
        message: string | null;
    }
    export interface IUntaxedQuery extends IAccounting.IScopeQuery {
        order_id?: string;
    }
    export interface IUntaxedItems {
        items: Array<{
            product_id: string;
            name: string;
            orders: number;
            amount: string;
        }>;
        orders: number;
        has_more: boolean;
    }
    export interface IItemTaxDeclare {
        choices: Array<{
            product_id: string;
            tax_id: string;
        }>;
        after_id?: string | null;
    }
    export interface IItemTaxDeclared {
        declared: number;
        refused: Array<{
            order_id: string;
            source_no: string | null;
            message: string;
        }>;
        next_id: string | null;
    }
    export interface ISourceScope {
        staff_id: string;
        source_groups: string[];
    }
    export interface ISourceScopeSave {
        scopes: ISourceScope[];
    }
    export {};
}
