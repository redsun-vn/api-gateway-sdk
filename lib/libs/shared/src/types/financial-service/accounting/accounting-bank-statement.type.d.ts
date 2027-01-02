import { tags } from 'typia';
import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingBankStatement {
    interface IQuery extends IAccounting.IPageQuery {
        account?: string;
        month?: string;
        status?: string;
        q?: string;
    }
    interface IDetailQuery extends IAccounting.IPageQuery {
        unmatched?: string;
    }
    interface IReconciliationQuery extends IAccounting.IPageQuery {
        statement_id: string;
        date?: string;
    }
    interface IImportQuery extends IAccounting.IScopeQuery {
        account: string;
        template: string;
    }
    interface IAccount {
        id: string;
        code: string;
        name: string;
        account_number: string | null;
        branch_id: string | null;
        active: boolean;
        currency?: string | null;
    }
    interface IBalances {
        statement_balance: string;
        ledger_balance: string;
        difference: string;
    }
    interface IRow extends IBalances {
        id: string;
        legal_entity_id: string;
        account: IAccount;
        month: string;
        status: string;
        unmatched_count: number;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        ledger_state: string;
        accounts: IAccount[];
    }
    interface IPayrollGroup {
        period: string;
        count: number;
        viewers: string[];
    }
    interface IDocumentLink {
        journal_entry_id: string | null;
        entry_no: string | null;
        document_no: string | null;
        source_kind: string | null;
        source_id: string | null;
        voucher_type: string | null;
    }
    interface IMatchedDocument extends IDocumentLink {
        key: string;
        posting_date: string | null;
        amount: string | null;
        payroll: IPayrollGroup | null;
        is_reversed: boolean;
        made_from_line: boolean;
    }
    interface ILineVoucher {
        id: string;
        voucher_no: string;
        type: string;
        document_status: string;
        posting_state: string;
        content_version: number;
        amount: string | null;
        made_from_line: boolean;
    }
    interface ILineTransfer {
        id: string;
        transfer_no: string;
        status: string;
        joined: boolean;
        waiting_for: string[];
    }
    interface ITransferHint {
        direction: string;
        fund: {
            id: string;
            name: string;
        } | null;
    }
    interface ILineCan {
        match: boolean;
        accept_suggestion: boolean;
        unmatch: boolean;
        edit: boolean;
        create_draft: boolean;
        join_transfer: boolean;
        leave_transfer: boolean;
        create_transfer: boolean;
        confirm_cash: boolean;
    }
    interface ILine {
        id: string;
        import_id: string;
        transaction_date: string;
        reference: string | null;
        description: string;
        debit: string;
        credit: string;
        balance: string;
        remaining: string;
        match_status: string;
        confidence: number | null;
        imported_by: string;
        content_version: number;
        documents: IMatchedDocument[];
        voucher: ILineVoucher | null;
        transfer: ILineTransfer | null;
        transfer_hint: ITransferHint | null;
        excess: {
            amount: string;
            posting_queue_id: string;
        } | null;
        can: ILineCan;
    }
    interface IImport {
        id: string;
        code: string;
        file_name: string;
        template_name: string;
        from_date: string;
        to_date: string;
        line_count: number;
        matched_count: number;
        skipped_count: number;
        opening_balance: string;
        closing_balance: string;
        imported_by: string;
        imported_at: string;
        can_download: boolean;
        can_delete: boolean;
        delete_lock: string | null;
        delete_lock_document?: string | null;
    }
    interface INotice {
        line_id: string;
        reference: string | null;
        document_no: string | null;
        reason: string;
    }
    interface ICoverage {
        last_day: string;
        missing_from: string | null;
        is_ended: boolean;
        declared_from: string | null;
        declared_by: string | null;
        declared_at: string | null;
        can_declare: boolean;
    }
    interface IDeclareQuiet {
        from: string & tags.Format<'date'>;
    }
    interface IQuietDeclared {
        declared_from: string;
    }
    interface IDetail extends IAccounting.IPage, IBalances {
        id: string;
        legal_entity_id: string;
        account: IAccount;
        month: string;
        status: string;
        ledger_state: string;
        period_locked: boolean;
        confirmed_by: string | null;
        confirmed_at: string | null;
        reconcile_date: string;
        coverage?: ICoverage;
        line_count: number;
        unmatched_count: number;
        lines: ILine[];
        imports: IImport[];
        notices: INotice[];
        excess_waiting: {
            count: number;
            total: string;
        };
        history: IAccounting.IChangeRow[];
        can: {
            import: boolean;
            update: boolean;
        };
    }
    interface IBookLine extends IDocumentLink {
        key: string;
        posting_date: string;
        description: string | null;
        money_in: string | null;
        money_out: string | null;
        payroll: IPayrollGroup | null;
    }
    interface IOpenItem extends IDocumentLink {
        date: string;
        reference: string | null;
        description: string | null;
        amount: string | null;
        carried_from: string | null;
        voucher: ILineVoucher | null;
        transfer: ILineTransfer | null;
        posting_queue_id: string | null;
        payroll: IPayrollGroup | null;
    }
    interface IOpenItems {
        total: string | null;
        count: number;
        items: IOpenItem[];
    }
    interface ITable {
        date: string;
        ledger_balance: string;
        with_voucher: IOpenItems;
        no_voucher: IOpenItems;
        excess: IOpenItems;
        not_deducted: IOpenItems;
        not_credited: IOpenItems;
        computed_balance: string;
        statement_balance: string;
        unexplained: string;
    }
    interface IReconciliation extends IAccounting.IPage {
        account: IAccount;
        month: string;
        table: ITable;
        book_lines: IBookLine[];
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        account: IAccount;
        month: string;
        table: ITable;
    }
    interface IPreviewLine {
        row_no: number;
        transaction_date: string;
        reference: string | null;
        description: string;
        debit: string;
        credit: string;
        balance: string;
        is_duplicate: boolean;
    }
    interface IPreview {
        account: IAccount;
        file_name: string;
        template_name: string;
        opening_balance: string;
        closing_balance: string;
        from_date: string;
        to_date: string;
        opening_state: string;
        line_count: number;
        duplicate_count: number;
        lines: IPreviewLine[];
    }
    interface IImported {
        id: string;
        code: string;
        statement_id: string;
        line_count: number;
        matched_count: number;
        skipped_count: number;
    }
    interface IUpdateLine {
        reference: string & tags.MinLength<1> & tags.MaxLength<100>;
        description: string & tags.MinLength<1> & tags.MaxLength<1000>;
        content_version: number;
    }
    interface IMatch {
        line_ids?: string[] & tags.MaxItems<500>;
        book_keys?: string[] & tags.MaxItems<500>;
        accept_suggestion?: boolean;
        transfer_id?: string;
        voucher_id?: string;
    }
    interface IMatched {
        statement_count: number;
        book_count: number;
        document_no: string | null;
    }
    interface IUnmatched {
        statement_count: number;
        reopened_month: boolean;
    }
    interface IDeclineSuggestion {
        declined_suggestion?: string;
    }
    interface ICreateVoucher extends IDeclineSuggestion {
        confirmed?: boolean;
    }
    interface IVoucherMade {
        voucher: {
            id: string;
            voucher_no: string;
            type: string;
        } | null;
        same_amount: {
            id: string | null;
            voucher_no: string | null;
            type: string;
            posting_date: string;
            payroll: IPayrollGroup | null;
        } | null;
    }
    interface ICreateTransfer extends IDeclineSuggestion {
        from_source_id: string & tags.MinLength<1>;
        to_source_id: string & tags.MinLength<1>;
    }
    interface ITransferMade {
        id: string;
        transfer_no: string;
    }
    interface ITemplateColumns {
        date: string;
        reference: string | null;
        description: string;
        debit: string;
        credit: string;
        balance: string;
    }
    interface ITemplateSave {
        name: string & tags.MinLength<1> & tags.MaxLength<100>;
        file_type: 'xlsx' | 'csv';
        sheet_name?: string | null;
        header_row: number & tags.Type<'uint32'> & tags.Minimum<1>;
        columns: ITemplateColumns;
        date_format: 'dd/MM/yyyy' | 'MM/dd/yyyy' | 'yyyy-MM-dd' | 'dd-MM-yyyy';
        number_format: 'dot' | 'comma';
        row_version: number | null;
    }
    interface ITemplate {
        bank_code: string;
        name: string;
        file_type: string;
        sheet_name: string | null;
        header_row: number;
        columns: ITemplateColumns;
        date_format: string;
        number_format: string;
        row_version: number;
        is_used: boolean;
        last_used_for: string[];
        history: IAccounting.IChangeRow[];
    }
}
