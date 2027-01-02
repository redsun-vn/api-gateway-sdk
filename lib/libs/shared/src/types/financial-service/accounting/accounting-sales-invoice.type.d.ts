import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingSalesInvoice {
    type Source = 'system' | 'manual';
    type Kind = 'sale' | 'asset_disposal';
    type Nature = 'original' | 'adjustment' | 'replacement';
    type Status = 'issued' | 'cancelled' | 'replaced';
    type TaxType = 'rated' | 'zero' | 'exempt' | 'not_declared';
    type Because = 'error' | 'return' | 'discount';
    type Tab = 'all' | 'unlinked' | 'tax_code_unchecked' | 'corrections' | 'cancelled';
    interface IQuery extends IAccounting.IPageQuery {
        tab?: Tab;
        search?: string;
        from?: string;
        to?: string;
        branch_id?: string;
        source?: Source;
        kind?: Kind;
        nature?: Nature;
        order_id?: string;
        fixed_asset_id?: string;
        sort?: 'issued_on' | 'number' | 'net_amount' | 'tax_amount' | 'total_amount' | 'status';
        direction?: 'asc' | 'desc';
    }
    interface IRelated {
        id: string | null;
        form_symbol: string | null;
        symbol: string | null;
        invoice_no: string;
        issued_on: string | null;
    }
    interface IRow {
        id: string;
        legal_entity_id: string;
        branch_id: string | null;
        branch_name: string | null;
        source: Source;
        kind: Kind;
        nature: Nature;
        status: Status;
        provider: string | null;
        form_symbol: string | null;
        symbol: string | null;
        invoice_no: string;
        issued_on: string;
        buyer_name: string | null;
        buyer_tax_code: string | null;
        order_id: string | null;
        order_code: string | null;
        fixed_asset_id?: string | null;
        fixed_asset_code?: string | null;
        fixed_asset_name?: string | null;
        currency_code: string;
        net_amount: string;
        tax_amount: string;
        total_amount: string;
        foreign_currency?: string | null;
        exchange_rate?: string | null;
        foreign_net_amount?: string | null;
        foreign_tax_amount?: string | null;
        foreign_total_amount?: string | null;
        has_amounts: boolean;
        is_cash_register: boolean;
        is_tax_code_unchecked: boolean;
        related: IRelated | null;
    }
    interface IAmounts {
        net_amount: string;
        tax_amount: string;
        total_amount: string;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: {
            all: number;
            unlinked: number;
            tax_code_unchecked: number;
            corrections: number;
            cancelled: number;
        };
        summary: IAmounts;
    }
    interface ITaxRow {
        tax_type: string | null;
        tax_rate: string | null;
        net_amount: string;
        tax_amount: string;
        foreign_net_amount?: string | null;
        foreign_tax_amount?: string | null;
    }
    interface ICorrection extends IAmounts {
        id: string;
        nature: Nature;
        status: Status;
        form_symbol: string | null;
        symbol: string | null;
        invoice_no: string;
        issued_on: string;
    }
    interface IDetail extends IRow {
        content_version: number;
        source_invoice_id: string | null;
        seller_tax_code: string;
        tax_authority_code: string | null;
        note: string | null;
        tax_rows: ITaxRow[];
        order_linked_by: 'system' | 'hand' | null;
        reason: string | null;
        because: Because | null;
        agreement_no: string | null;
        agreement_date: string | null;
        corrections: ICorrection[];
        remaining: IAmounts;
        foreign_remaining?: IAmounts | null;
        cancellation: {
            cancelled_on: string | null;
            cancelled_at: string | null;
            cancelled_by: string | null;
            reason: string | null;
        } | null;
        period: {
            id: string;
            period_code: string;
            state: string;
        } | null;
        is_period_locked: boolean;
        declaration: {
            id: string;
            period_code: string;
            status: string;
        } | null;
        revenue_entry: {
            id: string;
            entry_no: string;
        } | null;
        created_by: string | null;
        created_at: string;
        updated_by: string | null;
        updated_at: string;
        attachments: IAccounting.IAttachment[];
        history: IAccounting.IHistoryRow[];
        can: {
            update: boolean;
            link_order: boolean;
            unlink_order: boolean;
            adjust: boolean;
            replace: boolean;
            cancel: boolean;
            remove: boolean;
            attach: boolean;
        };
        blocked: string | null;
    }
    interface ITaxRowCreate {
        tax_type: TaxType;
        tax_rate?: string | null;
        net_amount: string;
        tax_amount: string;
    }
    interface ICreate {
        branch_id: string;
        kind: Kind;
        nature: Nature;
        provider: string;
        form_symbol: string;
        symbol: string;
        invoice_no: string;
        issued_on: string;
        tax_authority_code?: string | null;
        is_cash_register?: boolean;
        buyer_name: string;
        buyer_tax_code?: string | null;
        order_id?: string | null;
        fixed_asset_id?: string | null;
        note?: string | null;
        related_invoice_id?: string | null;
        because?: Because | null;
        reason?: string | null;
        agreement_no?: string | null;
        agreement_date?: string | null;
        currency?: string | null;
        exchange_rate?: string | null;
        tax_rows: ITaxRowCreate[];
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface IOrderOptionQuery extends IAccounting.IScopeQuery, IAccounting.IPageQuery {
        search?: string;
        branch_id?: string;
    }
    interface IOrderOption {
        order_id: string;
        order_code: string | null;
        branch_id: string;
        branch_name: string | null;
        recognized_on: string;
        partner_name: string | null;
        partner_tax_code: string | null;
        net_amount: string;
        tax_amount: string;
        total_amount: string;
        has_invoice: boolean;
    }
    interface IOrderOptionList extends IAccounting.IPage {
        rows: IOrderOption[];
    }
    interface IOrderLink {
        order_id: string | null;
        content_version: number;
    }
    interface ICancel {
        cancelled_on: string;
        reason: string;
        content_version: number;
    }
    interface ISaved {
        id: string;
        content_version: number;
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        voucher: IDetail;
    }
}
