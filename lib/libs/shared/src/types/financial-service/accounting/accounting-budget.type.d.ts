import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingBudget {
    type Status = 'draft' | 'waiting_approval' | 'approved' | 'rejected' | 'cancelled' | 'replaced';
    interface IRef {
        id: string;
        voucher_no: string;
        version: number;
        status: Status;
    }
    interface ISetting {
        near_percent: number;
        over_percent: number;
    }
    interface ISettingAnswer extends ISetting {
        row_version: number;
        editor_ids: string[];
    }
    interface ISettingSave extends ISetting {
        row_version: number;
    }
    interface IYear {
        code: string;
        from: string;
        to: string;
        months: string[];
    }
    interface IListQuery extends IAccounting.IPageQuery {
        status?: 'draft' | 'waiting_approval' | 'approved' | 'rejected';
        year?: string;
        search?: string;
    }
    interface IRow extends IRef {
        legal_entity_id: string;
        name: string;
        year: string;
        is_active: boolean;
        is_self_approval: boolean;
        total_amount: string;
        created_by: string;
        created_at: string;
        approved_by: string | null;
        approved_at: string | null;
    }
    interface ICommon {
        ledger_state: 'not_enabled' | 'trial' | 'official';
        years: IYear[];
        current_year: string;
    }
    interface IList extends IAccounting.IPage, ICommon {
        rows: IRow[];
        counts: {
            all: number;
            draft: number;
            waiting_approval: number;
            approved: number;
            rejected: number;
        };
    }
    interface IPlace {
        ledger_account_id: string | null;
        account_code: string | null;
        account_name: string | null;
        branch_id: string | null;
        branch_name: string | null;
        department_id: string | null;
        department_name: string | null;
        dimensions: Record<string, string>;
        dimension_names: Record<string, string>;
    }
    interface ILine extends IPlace {
        line_no: number;
        months: string[];
        total: string;
    }
    interface ILineSave {
        ledger_account_id?: string | null;
        branch_id?: string | null;
        department_id?: string | null;
        dimensions?: Record<string, string>;
        months: Array<string | null>;
    }
    interface ICreate {
        name?: string;
        year?: string;
        lines?: ILineSave[];
        import_ids?: string[];
        copy?: {
            id: string;
            kind: 'revise' | 'duplicate';
        };
    }
    interface IUpdate extends ISeen {
        name: string;
        year?: string;
        lines: ILineSave[];
        import_ids?: string[];
    }
    interface ISeen {
        row_version: number;
    }
    interface IApprove extends ISeen, IAccounting.INote {
    }
    interface IRefuse extends ISeen, IAccounting.IReason {
    }
    interface ISaved extends IRef {
        name: string;
        year: string;
        total_amount: string;
        row_version: number;
        is_active: boolean;
        is_self_approval: boolean;
        approver_ids: string[];
        next?: IAccountingApprovalLevel.INext | null;
    }
    interface IAction {
        code: 'edit' | 'submit' | 'cancel' | 'withdraw' | 'approve' | 'reject' | 'revise' | 'duplicate';
        locked: {
            code: 'maker_cannot_approve' | 'only_sender_withdraws' | 'year_has_open' | 'base_outdated';
            staff_ids: string[];
            budget: IRef | null;
        } | null;
    }
    interface IHistoryRow {
        id: string;
        action: string;
        actor_id: string | null;
        at: string;
        reason: string | null;
        level_no?: number | null;
        on_behalf_of?: string | null;
        delegation_no?: string | null;
        file: {
            id: string;
            file_name: string;
            line_count: number;
        } | null;
    }
    interface IDetail extends IRow, ICommon {
        row_version: number;
        lines: ILine[];
        previous: (IRef & {
            total_amount: string;
        }) | null;
        newer_budget?: IRef | null;
        submitted_by: string | null;
        submitted_at: string | null;
        decision: {
            by: string | null;
            at: string;
            reason: string | null;
        } | null;
        approver_ids: string[];
        editor_ids: string[];
        level: {
            current: number;
            total: number;
        } | null;
        needs_second_person: boolean;
        actions: IAction[];
        history: IHistoryRow[];
    }
    interface IOwnDimension {
        code: string;
        name: string;
    }
    interface ISheet {
        header: IAccounting.IExportHeader;
        budget: IRow;
        own_dimensions?: IOwnDimension[];
        lines: ILine[];
    }
    interface IListSheet {
        header: IAccounting.IExportHeader;
        rows: IRow[];
    }
    interface IOriginalFileQuery extends IAccounting.IScopeQuery {
        import_id?: string;
    }
    interface IImportQuery extends IAccounting.IScopeQuery {
        save?: string;
    }
    interface IImport {
        import_id: string | null;
        file_name: string;
        lines: ILine[];
        errors: Array<{
            row: number;
            reason: string;
        }>;
    }
    interface IPreviousYearQuery extends IAccounting.IScopeQuery {
        year: string;
        factor?: string;
    }
    interface IPreviousYear {
        state: 'not_enabled' | 'ready';
        is_unofficial: boolean;
        year: string;
        factor: string;
        lines: ILine[];
        has_payroll: boolean;
        is_payroll_skipped: boolean;
        blanks: Array<{
            line_no: number;
            months: string[];
        }>;
        viewer_ids: string[];
    }
    type Usage = 'within' | 'near' | 'over';
    interface IUsageQuery extends IAccounting.IScopeQuery {
        year?: string;
        period?: string;
        year_to_date?: string;
        status?: string;
        branch_id?: string;
        department_id?: string;
        cost_item?: string;
        project?: string;
    }
    interface IUsageFigures {
        budget: string;
        actual: string | null;
        committed: string | null;
        used_percent: string | null;
        remaining: string | null;
        is_hidden: boolean;
    }
    interface IUsageRow extends IPlace, IUsageFigures {
        line_id: string;
        usage: Usage | null;
    }
    interface IUsageAnswer {
        state: 'not_enabled' | 'ready';
        is_unofficial: boolean;
        years: IYear[];
        year: IYear;
        budget: {
            id: string;
            voucher_no: string;
            name: string;
            version: number;
        } | null;
        period: {
            code: string;
            is_year_to_date: boolean;
            from: string;
            to: string;
            state: string;
        };
        setting: ISetting;
        rows: IUsageRow[];
        total: IUsageFigures;
        near_count: number;
        over_count: number;
        has_overlap: boolean;
        salary_viewer_ids: string[];
    }
    interface IUsageSheet extends IUsageAnswer {
        header: IAccounting.IExportHeader;
        own_dimensions?: IOwnDimension[];
        made_by: string;
        made_at: string;
    }
    interface IDrillQuery extends IUsageQuery {
        line_id: string;
        page?: string;
        page_size?: string;
    }
    interface IUsageDocument {
        source_kind: string;
        source_id: string;
        document_no: string | null;
        can_open: boolean;
        date: string;
        description: string | null;
        status: string;
        amount: string | null;
    }
    interface IDrill extends IAccounting.IPage {
        account_code: string;
        account_name: string;
        rows: IUsageDocument[];
        amount: string | null;
        is_hidden: boolean;
        can_open_ledger: boolean;
        ledger_viewer_ids: string[];
    }
    interface ICheck {
        document_kind: 'cash_payment' | 'journal_voucher' | 'fund_transfer';
        document_id?: string | null;
        posting_date: string;
        branch_id?: string | null;
        partner_group?: string | null;
        lines: Array<{
            ledger_account_id?: string | null;
            category_card_id?: string | null;
            amount: string;
            branch_id?: string | null;
            department_id?: string | null;
            fixed_asset_id?: string | null;
            dimensions?: Record<string, string>;
        }>;
    }
    interface IWarning extends IPlace {
        line_id: string;
        usage: 'near' | 'over';
        period: string;
        budget: string | null;
        used: string | null;
        used_percent: string | null;
        remaining: string | null;
    }
    interface ICheckAnswer {
        warnings: IWarning[];
        can_open: boolean;
    }
}
