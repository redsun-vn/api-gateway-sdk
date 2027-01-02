import { IAccounting } from './accounting-common.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingFixedAsset {
    type Status = 'draft' | 'waiting_approval' | 'waiting' | 'in_use' | 'fully_depreciated' | 'disposed' | 'cancelled';
    type Source = 'purchase_invoice' | 'manual' | 'opening';
    type Origin = 'capital_contribution' | 'self_constructed' | 'donated' | 'other';
    type DonationTerms = 'free' | 'conditional' | 'capital';
    interface INamed {
        id: string;
        code: string | null;
        name: string | null;
    }
    interface IWarning {
        code: string;
        period_code: string | null;
        count: number | null;
        amount: string | null;
        min_months: number | null;
        max_months: number | null;
        since: string | null;
        documents: IDocument[];
        staff_ids: string[];
    }
    interface IDocument {
        type: string;
        id: string;
        document_no: string | null;
        status: string;
        date: string | null;
        amount: string | null;
    }
    interface ILocked {
        code: string;
        period_code: string | null;
        staff_ids: string[];
        documents: IDocument[];
        fields: string[];
        count: number | null;
    }
    interface IAction {
        code: string;
        locked: ILocked | null;
    }
    interface IAccountLine {
        account_code: string;
        account_name: string | null;
        branch_id: string | null;
        department_id: string | null;
        cost_type: string | null;
        debit: string;
        credit: string;
    }
    interface IEntry {
        state: string;
        journal_entry_id: string | null;
        entry_no: string | null;
        posting_date: string | null;
        lines: IAccountLine[];
        reason: string | null;
        voucher: IDocument | null;
    }
    interface IBooks {
        legal_entity_id: string;
        legal_name: string;
        tax_code?: string | null;
        regime_code?: string | null;
        ledger_state: string;
        single_person: boolean;
        has_branches: boolean;
        whole_entity: boolean;
    }
    interface IQuery extends IAccounting.IPageQuery {
        s?: string;
        status?: string;
        category_id?: string;
        branch_id?: string;
        department_id?: string;
        acquired_from?: string;
        acquired_to?: string;
        source?: string;
        changed?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
    interface IRow {
        id: string;
        legal_entity_id: string;
        code: string;
        name: string;
        serial_no: string | null;
        status: Status;
        source: Source;
        category: INamed | null;
        branch_id: string;
        branch_name: string | null;
        department_id: string | null;
        department_name: string | null;
        cost: string;
        accumulated_depreciation: string;
        net_book_value: string;
        acquired_on: string;
        depreciation_start: string;
        useful_months: number | null;
        disposed_on: string | null;
        changed_since_last_run: boolean;
        disposal_waiting: string | null;
    }
    interface ISums {
        cost: string;
        accumulated_depreciation: string;
        net_book_value: string;
    }
    interface IWaitingCards {
        count: number;
        period_codes: string[];
    }
    interface IList extends IAccounting.IPage, IBooks {
        rows: IRow[];
        counts: Record<string, number>;
        summary: ISums;
        waiting: IWaitingCards;
    }
    interface IOptionQuery extends IAccounting.IPageQuery {
        s?: string;
        purpose?: string;
        branch_id?: string;
        except?: string;
    }
    interface IOption {
        id: string;
        code: string;
        name: string;
        status: Status;
        branch_id: string;
        branch_name: string | null;
        department_id: string | null;
        department_name: string | null;
        cost: string;
        accumulated_depreciation: string;
        net_book_value: string;
        disposed_on: string | null;
        disposal: IDocument | null;
    }
    interface IOptionList extends IAccounting.IPage {
        rows: IOption[];
    }
    interface IMonth {
        run_id: string;
        document_no: string | null;
        period_code: string;
        status: string;
        amount: string;
        accumulated_depreciation: string;
        net_book_value: string;
    }
    interface IFixedField {
        field: string;
        reason: string;
    }
    interface ICard extends IRow {
        version: number;
        monthly_amount: string | null;
        remaining_months: number | null;
        cost_type: string | null;
        category_min_months: number | null;
        category_max_months: number | null;
        note: string | null;
        origin: Origin | null;
        donation_terms: DonationTerms | null;
        source_document: IDocument | null;
        created_by: string;
        created_at: string;
    }
    interface IDetail extends ICard {
        books: IBooks;
        opening: {
            as_of: string;
            accumulated_depreciation: string;
        } | null;
        acquisition_entry: IEntry;
        months: IMonth[];
        documents: IDocument[];
        warnings: IWarning[];
        fixed_fields: IFixedField[];
        actions: IAction[];
        history: IAccounting.IChangeRow[];
        attachments: IAccounting.IAttachment[];
        acquisition_id: string | null;
    }
    interface IUpdate {
        version: number;
        name?: string;
        code?: string;
        category_id?: string;
        serial_no?: string | null;
        depreciation_start?: string;
        useful_months?: number;
        branch_id?: string;
        department_id?: string;
        note?: string | null;
    }
    type IConfirm = IUpdate;
    interface ISaved {
        id: string;
        code: string;
        status: Status;
        version: number;
    }
    interface IOpeningCreate {
        code?: string;
        name: string;
        category_id: string;
        serial_no?: string | null;
        branch_id: string;
        department_id: string;
        cost: string;
        accumulated_depreciation: string;
        acquired_on: string;
        depreciation_start: string;
        useful_months: number;
        as_of?: string;
        note?: string | null;
    }
    interface IAcquisitionQuery extends IAccounting.IPageQuery {
        s?: string;
        from?: string;
        to?: string;
        branch_id?: string;
        mine?: string;
        status?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
    interface IAcquisitionRow {
        kind: 'voucher' | 'card';
        id: string;
        legal_entity_id: string;
        voucher_id: string | null;
        document_no: string | null;
        date: string;
        asset_code: string;
        asset_name: string;
        branch_id: string;
        branch_name: string | null;
        origin: string;
        cost: string;
        created_by: string | null;
        status: string;
        marks: string[];
    }
    interface IAcquisitionList extends IAccounting.IPage, IBooks {
        rows: IAcquisitionRow[];
        counts: Record<string, number>;
        waiting: IWaitingCards;
    }
    interface ICreate {
        origin: Origin;
        donation_terms?: DonationTerms | null;
        acquired_on: string;
        name: string;
        code?: string;
        category_id: string;
        cost: string;
        serial_no?: string | null;
        depreciation_start?: string;
        useful_months: number;
        branch_id: string;
        department_id: string;
        description?: string | null;
    }
    interface IDraftUpdate extends ICreate {
        content_version: number;
    }
    interface IDocumentSaved extends IAccountingVoucher.ISaved {
        asset_id: string;
        asset_code: string;
    }
    interface IDocumentState {
        books: IBooks;
        period_code: string | null;
        period_state: string;
        approver_ids: string[];
        entry: IEntry;
        warnings: IWarning[];
        actions: IAction[];
    }
    interface ISuggestedPair {
        debit: {
            account_code: string;
            name: string;
        } | null;
        credit: {
            account_code: string;
            name: string;
        } | null;
    }
    interface IAcquisition extends IDocumentState {
        asset: ICard;
        origin: Origin;
        donation_terms: DonationTerms | null;
        suggested_pair: ISuggestedPair | null;
        waiting_documents: IDocument[];
    }
    interface IAcquisitionDetail extends IAccountingVoucher.IDetail {
        acquisition: IAcquisition;
    }
    interface IFormQuery extends IAccounting.IScopeQuery {
        on?: string;
        name?: string;
        department_id?: string;
    }
    interface IForm {
        books: IBooks;
        today: string;
        cost_threshold: string | null;
        open_from: string | null;
        similar_purchase_invoices: IDocument[];
        cost_type: string | null;
    }
    interface IRegisterQuery extends IAccounting.IPageQuery {
        from: string;
        to: string;
        s?: string;
        branch_id?: string;
        category_id?: string;
        group?: string;
        old?: string;
        hide_reversed?: string;
        sort?: string;
        direction?: 'asc' | 'desc';
    }
    interface IRegisterExportQuery extends IRegisterQuery {
        cols?: string;
    }
    interface IRegisterSums {
        opening_cost: string;
        increase: string;
        decrease: string;
        closing_cost: string;
        opening_accumulated: string;
        depreciation: string;
        accumulated_decrease: string;
        closing_accumulated: string;
        net_book_value: string;
    }
    interface IRegisterRow extends IRegisterSums {
        id: string;
        legal_entity_id: string;
        code: string;
        name: string;
        status: string;
        disposed_on: string | null;
        category: INamed | null;
        branch_id: string;
        branch_name: string | null;
        department_id: string | null;
        department_name: string | null;
        acquired_on: string;
        useful_months: number | null;
        remaining_months: number | null;
    }
    interface IRegisterGroup extends IRegisterSums {
        key: string;
        name: string | null;
        count: number;
    }
    interface IRegisterAccount {
        kind: string;
        account_code: string;
        account_name: string;
        ledger_amount: string;
        register_amount: string;
        difference: string;
    }
    interface IRegister extends IAccounting.IPage, IBooks {
        from: string;
        to: string;
        rows: IRegisterRow[];
        groups: IRegisterGroup[];
        totals: IRegisterSums;
        comparison: {
            matched: boolean;
            accounts: IRegisterAccount[];
        } | null;
        months_not_run: string[];
        waiting: IWaitingCards;
    }
    interface IRegisterEntryQuery extends IRegisterQuery {
        asset_id: string;
        column: string;
    }
    interface IRegisterEntry {
        document: IDocument;
        date: string;
        amount: string;
        is_reversal: boolean;
        is_reversed: boolean;
        journal_entry_id: string | null;
        entry_no: string | null;
    }
    interface IRegisterEntries {
        rows: IRegisterEntry[];
        total: string;
    }
    interface IRegisterDifference {
        kind: 'card' | 'entry';
        figure: string;
        account_code: string;
        asset_id: string | null;
        asset_code: string | null;
        asset_name: string | null;
        journal_entry_id: string | null;
        entry_no: string | null;
        document_no: string | null;
        date: string | null;
        ledger_amount: string;
        register_amount: string;
        difference: string;
    }
    interface IRegisterDifferences {
        rows: IRegisterDifference[];
        accounts: IRegisterAccount[];
    }
}
