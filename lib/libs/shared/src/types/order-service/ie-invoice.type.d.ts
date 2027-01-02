import { tags } from 'typia';
import { E_INVOICE_PROVIDER_ENUM } from '../../enum';
export declare namespace IEInvoice {
    interface IEInvoiceConfigRequest {
        username?: string;
        password?: string;
        provider: E_INVOICE_PROVIDER_ENUM;
        isCreated?: boolean;
        timeout?: number;
        autoPublishEnabled?: boolean;
        isActive?: boolean;
        undeclared_line_tax_id?: string;
        [key: string]: any;
    }
    interface IEInvoiceConfigResponse {
        id: number | string;
        target: string;
        targetId: string;
        hasUsername?: boolean;
        hasPassword?: boolean;
        hasClientId?: boolean;
        hasClientSecret?: boolean;
        credentials_saved_at?: string | null;
        provider: E_INVOICE_PROVIDER_ENUM;
        timeout?: number;
        autoPublishEnabled?: boolean;
        isActive?: boolean;
        appId?: string;
        companyTaxCode?: string;
        invSeries?: string;
        invoiceName?: string;
        defaultCurrency?: string;
        defaultExchangeRate?: number | string;
        companyCode?: string;
        templateId?: string;
        invoiceSymbolMTT?: string;
        invoiceSymbolGTGT?: string;
        undeclared_line_tax_id?: string;
    }
    type IInvoiceStatus = 'pending' | 'sending' | 'published' | 'awaiting_signature' | 'unverified' | 'blocked' | 'failed' | 'cancelled';
    interface IInvoicePublishRequest {
        undeclared_line_tax_id?: string | null;
        sendEmail?: boolean;
        [key: string]: any;
    }
    interface IInvoiceDocument {
        template_code: string | null;
        serial: string | null;
        number: string | null;
        issued_date: string | null;
        tax_authority_code: string | null;
        seller_tax_code: string | null;
        is_effective: boolean;
    }
    interface IInvoiceSendingResult {
        success: boolean;
        order_id: string;
        status: IInvoiceStatus;
        provider?: E_INVOICE_PROVIDER_ENUM;
        ref_id?: string;
        document: IInvoiceDocument | null;
    }
    interface IInvoiceIssue {
        code: string;
        message: string;
        line_item_ids: string[];
        details?: Record<string, string>;
    }
    type IInvoiceNature = 'original' | 'adjustment' | 'replacement';
    type IAdjustmentDirection = 'increase' | 'decrease' | 'information';
    interface IOrderInvoiceCorrection {
        id?: string;
        nature?: IInvoiceNature;
        adjustment_direction?: IAdjustmentDirection | null;
        original_invoice_id?: string | null;
        correction_reason?: string | null;
        is_in_force?: boolean;
        is_tax_code_unchecked?: boolean;
        buyer_tax_code?: string | null;
        adjustment_count?: number;
        can_adjust?: boolean;
        can_replace?: boolean;
        adjust_blocked?: string | null;
        replace_blocked?: string | null;
    }
    interface IOrderInvoice extends IOrderInvoiceCorrection {
        order_id: string;
        order_code: string | null;
        branch_id: string | null;
        provider: E_INVOICE_PROVIDER_ENUM;
        ref_id: string | null;
        status: IInvoiceStatus;
        is_cash_register: boolean;
        error_code: string | null;
        error_message: string | null;
        document: IInvoiceDocument | null;
        invoice_total: string | null;
        verified_by: string | null;
        verified_at: string | null;
        verification_note: string | null;
        published_at: string | null;
        updated_at: string | null;
    }
    interface IOrderInvoiceQuery {
        status?: IInvoiceStatus[];
        order_id?: string[];
        page?: number & tags.Type<'uint32'> & tags.Minimum<1>;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1> & tags.Maximum<100>;
    }
    interface IInvoiceSignedRequest {
        template_code?: string & tags.MaxLength<20>;
        serial?: string & tags.MaxLength<20>;
        number?: string & tags.MaxLength<20>;
        issued_date?: string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>;
        tax_authority_code?: string & tags.MaxLength<100>;
        note?: string & tags.MaxLength<1000>;
    }
    interface IInvoiceVerifyRequest {
        result: 'issued' | 'not_issued';
        awaiting_signature?: boolean;
        template_code?: string & tags.MaxLength<20>;
        serial?: string & tags.MaxLength<20>;
        number?: string & tags.MaxLength<20>;
        issued_date?: string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>;
        tax_authority_code?: string & tags.MaxLength<100>;
        note?: string & tags.MaxLength<1000>;
    }
    interface IInvoiceReplaceRequest {
        reason: string & tags.MinLength<1> & tags.MaxLength<1000>;
        agreement_no?: (string & tags.MaxLength<100>) | null;
        agreement_date?: (string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>) | null;
        idempotency_key?: string & tags.MinLength<1> & tags.MaxLength<100>;
    }
    interface IInvoiceAdjustLine {
        line_item_id: string;
        quantity?: string | null;
        net_amount?: string | null;
        tax_amount?: string | null;
    }
    interface IInvoiceAdjustBuyer {
        company_name?: string | null;
        name?: string | null;
        address?: string | null;
        email?: string | null;
        phone?: string | null;
        tax_code?: string | null;
    }
    interface IInvoiceAdjustRequest extends IInvoiceReplaceRequest {
        direction: IAdjustmentDirection;
        because: 'error' | 'return' | 'discount';
        lines?: IInvoiceAdjustLine[];
        buyer?: IInvoiceAdjustBuyer | null;
    }
    interface IInvoiceLookup {
        found: boolean;
        document: IInvoiceDocument | null;
    }
    interface IPublishRequest {
        templateId?: string;
        taxCode?: string;
        address?: string;
        sendEmail?: boolean;
        sendFile?: boolean;
        receiverEmail?: string;
        receiverName?: string;
    }
    interface ICancelRequest {
        reason?: string;
    }
    interface IInvoicePrintParams {
        isDev?: boolean;
    }
    interface IEInvoiceTemplateResponse {
        qlmtke_id: string;
        qlkhsdung_id: string;
        lhdon: number | null;
        hthuc: string | null;
        khdon: string | null;
        khhdon: string;
        sdmau: number;
        code: string;
        nglap: string;
        nlap: string;
        loaikh: number;
        tenbl: string | null;
        loaibl: string | null;
        solienbl: string | null;
        sottbl: string | null;
        htbl: string | null;
        khmbl: string | null;
        tinh_code: string | null;
        mtttien: string | null;
        permission_id: string;
        qlkhsdung_id1: string;
        wb_user_id: string;
        value: string;
        id: string;
    }
    interface IEInvoiceTestConnectionInput {
        provider: E_INVOICE_PROVIDER_ENUM;
        username: string;
        password: string;
        [key: string]: any;
    }
    interface IEInvoicePrintParams {
        isDev?: boolean;
    }
    interface IInvoiceFile {
        filename: string;
        data: string;
    }
    interface IInvoiceDownloadLink {
        path: string;
    }
    interface IInvoiceAccessRequest {
        order_code: string & tags.MinLength<1> & tags.MaxLength<100>;
        shop_id: string | number;
        confirmation?: string & tags.MaxLength<20>;
    }
    interface IInvoiceAccess {
        status: 'granted' | 'question' | 'contact_seller';
        ask?: 'phone' | 'tax_code';
        downloadCode?: string;
    }
}
