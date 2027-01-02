import { IAccounting } from './accounting-common.type';
import { IAccountingFinancialStatement } from './accounting-financial-statement.type';
import { IAccountingStatementNote } from './accounting-statement-note.type';
export declare namespace IAccountingStatementSet {
    type Status = 'draft' | 'pending_approval' | 'approved' | 'rejected' | 'cancelled';
    interface IRow {
        id: string;
        legal_entity_id: string;
        period_type: string;
        period: string;
        version_no: number;
        status: Status;
        is_self_approval: boolean;
        is_stale: boolean;
        snapshot_at: string;
        created_by: string;
        created_at: string;
        submitted_by: string | null;
        submitted_at: string | null;
        approved_by: string | null;
        approved_at: string | null;
    }
    interface ILock {
        code: 'period_not_locked' | 'ledger_trial' | 'ledger_not_enabled' | 'template_missing' | 'check_failed' | 'check_not_ready' | 'unclassified_cash' | 'notes_incomplete' | 'maker_cannot_approve' | 'no_approver' | 'snapshot_changed' | 'no_prior_year' | 'single_employee_payroll' | 'missing_tax_authority' | 'missing_entity_info' | 'form_without_layout' | 'missing_signer' | 'restricted_too_much' | 'no_tax_file_format';
        staff_ids: string[];
        check: IAccountingFinancialStatement.ICheck | null;
        count: number | null;
        amount: string | null;
        fields: string[];
    }
    interface IAction {
        code: 'create' | 'recreate' | 'update' | 'submit' | 'save_and_apply' | 'withdraw' | 'approve' | 'reject' | 'edit_again' | 'cancel_draft' | 'edit_notes' | 'copy_prior_year_notes' | 'enter_prior_year' | 'declare_restricted_cash' | 'classify_cash' | 'print_set' | 'export_set' | 'export_tax_file';
        locked: ILock | null;
    }
    interface IList {
        state: 'not_enabled' | 'template_missing' | 'ready';
        period_type: string;
        period: string;
        period_state: string;
        ledger_state: string;
        current_id: string | null;
        rows: IRow[];
        actions: IAction[];
    }
    interface IMember {
        report_code: string;
        name: string;
        form_code: string;
        optional: boolean;
        included: boolean;
    }
    interface IRestrictedCash {
        id: string;
        amount: string;
        term: 'short' | 'long';
        note: string | null;
    }
    interface IDetail extends IRow {
        row_version: number;
        cash_flow_method: 'direct' | 'indirect';
        members: IMember[];
        checks: IAccountingFinancialStatement.ICheck[];
        unclassified: IAccountingFinancialStatement.IUnclassified | null;
        notes_missing: number;
        restricted_cash: IRestrictedCash[] | null;
        has_prior_year_figures: boolean;
        request_invalidated: boolean;
        rejection: {
            by: string | null;
            at: string;
            reason: string;
        } | null;
        approver_ids: string[];
        tax_file: ITaxFile | null;
        actions: IAction[];
        history: IAccounting.IHistoryRow[];
    }
    interface ITaxFile {
        tax_code: string | null;
        tax_authority_code: string | null;
        formats: Array<{
            version: string;
            effective_from: string;
        }>;
    }
    interface ICreate {
        period_type: string;
        period: string;
    }
    interface ISeen {
        row_version: number;
    }
    interface IUpdate extends ISeen {
        cash_flow_method?: string;
        include_cash_flow?: boolean;
    }
    interface IReject extends ISeen, IAccounting.IReason {
    }
    interface ISaved {
        id: string;
        status: Status;
        version_no: number;
        row_version: number;
    }
    interface IRestrictedCashSave extends ISeen {
        rows: Array<{
            amount: string;
            term: string;
            note?: string | null;
        }>;
    }
    interface IPriorYear {
        can_edit: boolean;
        reports: Array<{
            report_code: string;
            name: string;
            lines: Array<{
                code: string;
                label: string;
                level: number;
                kind: string;
                is_deduction: boolean;
                amount: string | null;
            }>;
        }>;
        evidence: IAccounting.IAttachment[];
        entered_by: string | null;
        entered_at: string | null;
    }
    interface IPriorYearSave extends ISeen {
        figures: Array<{
            report_code: string;
            code: string;
            amount: string;
        }>;
        attachments?: IAccounting.IAttachmentCreate[];
    }
    interface ITaxFileQuery extends IAccounting.IScopeQuery {
        format_version?: string;
    }
    interface IPrintQuery extends IAccountingFinancialStatement.IReportQuery {
        reports?: string;
        hide_empty?: string;
    }
    interface IPrint {
        marks: string[];
        file_name: string;
        set: {
            id: string;
            version_no: number;
            status: Status;
            period: string;
        } | null;
        reports: IAccountingFinancialStatement.IReport[];
        notes: IAccountingStatementNote.INotes | null;
    }
    interface ITaxFilingFile {
        file_name: string;
        format_version: string;
        content: string | null;
        errors: Array<{
            path: string;
            message: string;
        }>;
    }
}
