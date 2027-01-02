import { IAccounting } from './accounting-common.type';
import { IAccountingChart } from './accounting-chart.type';
import { IAccountingDashboard } from './accounting-dashboard.type';
import { IAccountingPostingQueue } from './accounting-posting-queue.type';
export declare namespace IAccountingSetup {
    interface ISettings {
        flags?: Record<string, boolean>;
        accounts?: Record<string, string>;
        days?: {
            invoice_wait?: number;
            transfer_wait?: number;
        };
        tax_authority_code?: string;
        statement?: IStatementSave;
    }
    interface IStatementSave {
        template?: string;
        is_outsourced?: boolean;
        preparer_name?: string;
        chief_accountant_name?: string;
        legal_representative_name?: string;
        accounting_service_name?: string;
        accounting_service_certificate?: string;
    }
    interface IStatement extends Required<IStatementSave> {
        forms: Array<{
            template: string;
            form_code: string;
        }>;
    }
    interface ISetup {
        legal_entity_id: string;
        currency_code: string;
        currency_decimals: number;
        fiscal_year_start_month: number;
        fiscal_year_start_day: number;
        ledger_start_date: string;
        ledger_state: string;
        settings: ISettings;
        optional_rules: Record<string, {
            from: string;
            to?: string;
        }>;
        official_requested_by: string | null;
    }
    interface ISave {
        regime_id?: string;
        currency_code: string;
        currency_decimals: number;
        fiscal_year_start_month: number;
        fiscal_year_start_day?: number;
        ledger_start_date: string;
        settings?: ISettings;
        union_fee?: IUnionFeeSave;
        statement?: IStatementSave;
        purchase_payable_source?: IPayableSourceSave;
    }
    type IPayableSourceCode = 'finance_purchase_invoice' | 'ops_payable_handover';
    interface IPayableSourceSave {
        source: IPayableSourceCode;
        effective_from: string;
    }
    interface IPayableSourceChange extends IPayableSourceSave {
        id: string;
        changed_by: string;
        changed_at: string;
    }
    interface IPayableSource {
        source: IPayableSourceCode;
        effective_from: string | null;
        upcoming: IPayableSourceSave | null;
        start_dates: string[];
        history: IPayableSourceChange[];
    }
    interface IUnionFeeSave {
        enabled: boolean;
        rate: string;
        effective_from: string;
    }
    interface IUnionFeeChange extends IUnionFeeSave {
        id: string;
        changed_by: string;
        changed_at: string;
    }
    interface IUnionFee {
        enabled: boolean;
        rate: string;
        effective_from: string | null;
        rule_switched_off: boolean;
        history: IUnionFeeChange[];
    }
    interface IDetail {
        setup: ISetup | null;
        regimes: IAccountingChart.IRegime[];
        regime_history: Array<{
            regime_id: string;
            effective_from: string;
            created_by: string;
            created_at: string;
        }>;
        sources: Array<{
            code: string;
            name: string;
            required_for_official: boolean;
            connected_at: string | null;
            backfilled_until: string | null;
            backfill_finished_at: string | null;
        }>;
        queue_source_scopes: IAccountingPostingQueue.ISourceScope[];
        tax_code_mismatches?: Array<{
            config_id: string;
            branch_id: string | null;
            branch_name: string | null;
            company_tax_code: string;
            legal_entity_tax_code: string;
        }>;
        union_fee?: IUnionFee | null;
        statement?: IStatement | null;
        purchase_payable_source?: IPayableSource | null;
        choice_locks?: {
            regime: string | null;
            fiscal_year: string | null;
            ledger_start: string | null;
        } | null;
    }
    interface IBalanceCheck {
        id: string;
        legal_entity_id: string;
        status: string;
        difference_count: number;
        differences: Array<{
            ledger_account_id: string;
            account_code: string;
            partner_uuid: string | null;
            fiscal_period_id: string;
            period_code: string;
            before: {
                debit: string;
                credit: string;
            } | null;
            after: {
                debit: string;
                credit: string;
            } | null;
        }>;
        figures_hidden: boolean;
        checked_by: string;
        checked_at: string;
        decided_by: string | null;
        decided_at: string | null;
    }
    interface IBackfill {
        types: Array<{
            type: string;
            count: number;
        }>;
        total: number;
        waiting: number;
        to_verify: number;
        before_start: number;
        opening_document_missing: number;
        opening_documents: Array<{
            voucher_id: string;
            voucher_no: string | null;
            partner_uuid: string;
            partner_name: string | null;
            side: string;
            document_no: string | null;
        }>;
    }
    interface IState {
        backfill?: IBackfill | null;
        ledger_state: string;
        ledger_start_date: string | null;
        missing: string[];
        conditions?: IAccountingDashboard.ICondition[];
        official_request: ({
            id: string;
            requested_by: string;
            requested_at: string;
            note: string | null;
        } & IAccounting.IApprovers) | null;
        last_balance_check: (IBalanceCheck & {
            requested_by: string | null;
        }) | null;
    }
    interface IUnpostedQuery extends IAccounting.IPageQuery {
        type?: string;
    }
    interface IUnposted {
        id: string;
        type: string;
        no: string | null;
        day: string | null;
        side: string | null;
    }
    interface IUnpostedList extends IAccounting.IPage {
        rows: IUnposted[];
    }
    interface IDutyRule {
        code: string;
        level: string;
        sides: string[][][];
    }
    interface IPeople {
        people: Array<{
            staff_id: string;
            is_owner: boolean;
            counted: boolean;
        }>;
        single_person: boolean;
        rules: IDutyRule[];
        conflicts: Array<{
            staff_id: string;
            rule: string;
            level: string;
        }>;
        missing_closing_approver: boolean;
    }
    interface IDepositQuery extends IAccounting.IScopeQuery {
        codes: string;
    }
    interface IDeposit {
        code: string;
        state: string;
        remaining_amount: string | null;
    }
    interface IOfficialRequested extends IAccounting.IApprovers {
        request_id: string | null;
    }
    interface IOverwritten {
        overwritten: number;
    }
    interface IRebuilt {
        removed_entries: number;
        removed_queue_rows: number;
        posted_vouchers: number;
        waiting_vouchers: number;
    }
    interface INumberRule {
        document_type: string;
        branch_id: string | null;
        branch_code: string | null;
        pattern: string;
        reset_period: string;
        allow_manual: boolean;
        book_no: string | null;
        is_default?: boolean;
    }
    interface INumberRuleRow extends INumberRule {
        name: string;
        default_pattern: string;
        next_number: string;
    }
    interface INumberRulePreviewQuery extends IAccounting.IScopeQuery {
        pattern: string;
        reset_period: string;
        branch_id?: string;
        branch_code?: string;
        next?: string;
    }
    interface INumberRulePreview {
        numbers: string[];
        problems: string[];
    }
    interface INumberRuleHistoryQuery extends IAccounting.IPageQuery {
        record_id?: string;
    }
    interface INumberRuleBranchQuery extends IAccounting.IScopeQuery {
        branch_id: string;
    }
    interface INumberRuleSave {
        pattern: string;
        reset_period: string;
        branch_id?: string | null;
        branch_code?: string | null;
        allow_manual?: boolean;
        book_no?: string | null;
        next?: number;
    }
}
