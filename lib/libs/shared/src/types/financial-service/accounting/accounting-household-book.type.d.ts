import { IAccounting } from './accounting-common.type';
import { IAccountingHouseholdBusiness } from './accounting-household-business.type';
export declare namespace IAccountingHouseholdBook {
    interface IQuery extends IAccounting.IScopeQuery {
        book?: string;
        period?: string;
        group?: string;
        fund?: string;
        product?: string;
        party?: string;
        asset_kind?: string;
        hide_reversed?: string;
    }
    interface ISourceQuery extends IQuery {
        row: string;
    }
    interface IPeriod {
        code: string;
        kind: string;
        from: string;
        to: string;
        locked: boolean;
    }
    interface IBookName {
        code: string;
        name: string;
    }
    interface IBookChoice extends IBookName {
        periods: string[] | null;
    }
    interface IPrintNotes {
        source: string;
        unit: string;
        preparer: string | null;
        stamped: string | null;
        period: string | null;
        is_report: boolean;
    }
    interface ITemplate extends IBookName {
        owner_label: string;
        orientation: string;
        signers: string[];
        filters: string[];
        has_tax: boolean;
        print: IPrintNotes | null;
    }
    interface IColumn {
        key: string;
        label: string;
        heading: string | null;
        headings: string[];
        symbol: string | null;
        kind: string;
    }
    interface IRow {
        key: string;
        kind: string;
        cells: Array<string | null>;
        ungrouped_amount: string | null;
        has_source: boolean;
    }
    interface IChoiceOption {
        value: string;
        label: string;
    }
    interface IUngrouped {
        items: number;
        total: string;
        grouped: string;
        ungrouped: string;
    }
    interface IGapCause {
        document_type: string;
        document_id: string;
        document_no: string;
        day: string;
        amount: string | null;
        reason: string;
    }
    interface IKeptFigures {
        waiting: string[];
        later: string[];
    }
    interface IBook {
        status: string;
        legal_entity_id: string;
        legal_name: string;
        address: string | null;
        tax_code: string | null;
        time_zone: string;
        ledger_state: 'not_enabled' | 'trial' | 'official';
        effective_from: string | null;
        period: IPeriod;
        months: Array<{
            period_code: string;
            locked: boolean;
        }>;
        books: IBookChoice[];
        template: ITemplate | null;
        columns: IColumn[];
        rows: IRow[];
        foot: IRow[];
        notes: string[];
        groups: IChoiceOption[];
        funds: IChoiceOption[];
        products: IChoiceOption[];
        parties: IChoiceOption[];
        asset_kinds: IChoiceOption[];
        bookkeeper_id: string | null;
        balance_gap: string | null;
        gap_causes: IGapCause[];
        kept_figures: IKeptFigures;
        ungrouped: IUngrouped | null;
        earlier_revenue: {
            from: string;
            to: string;
            amount: string;
        } | null;
        revenue: IAccountingHouseholdBusiness.IRevenueNotice | null;
        hides_cost: boolean;
        hides_salary: boolean;
        checksum: string | null;
        period_name: string;
    }
    interface IStockItem {
        code: string | null;
        name: string;
        quantity: string;
    }
    interface ISource {
        document_type: string;
        document_id: string;
        document_no: string;
        document_date: string;
        description: string | null;
        amount: string | null;
        industries: string[];
        has_ungrouped: boolean;
        money_source: string | null;
        stock_items: IStockItem[];
        reverses_no: string | null;
        reversed_by_no: string | null;
    }
    interface ISourceList {
        rows: ISource[];
        total: string | null;
    }
}
