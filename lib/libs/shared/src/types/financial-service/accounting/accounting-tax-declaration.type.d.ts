import { IAccounting } from './accounting-common.type';
import { IAccountingTaxDeclarationFigures as IFigures } from './accounting-tax-declaration-figures.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingTaxDeclaration {
    interface IQuery extends IAccounting.IPageQuery {
        year?: string;
        mine?: string;
        status?: string;
        sort?: string;
        order?: string;
    }
    interface IPeriod {
        period_code: string;
        kind: 'month' | 'quarter';
        start_date: string;
        end_date: string;
    }
    interface IDeadline {
        filing_deadline: string;
        overdue: boolean;
        due_soon: boolean;
    }
    interface IRow extends IPeriod, IDeadline {
        id: string;
        voucher_no: string;
        legal_entity_id: string;
        status: string;
        marks: string[];
        method: 'deduction' | 'direct';
        output_net: string;
        input_deductible: string | null;
        payable: string;
        carry_forward: string;
        created_by: string;
        created_at: string;
    }
    interface IPeriodChoice extends IPeriod {
        state: string;
        declaration_id: string | null;
        declaration_status: string | null;
        locked: ILocked | null;
    }
    interface IEstimate extends IPeriod {
        as_of: string;
        method: 'deduction' | 'direct';
        output_net: string;
        input_deductible: string | null;
        payable: string;
        carry_forward: string;
        ledger_payable: string | null;
    }
    interface IList extends IAccounting.IPage {
        state: string;
        legal_entity_id: string;
        legal_name: string;
        ledger_state: string;
        single_person: boolean;
        rows: IRow[];
        counts: Record<string, number>;
        years: number[];
        estimate: IEstimate | null;
        periods: IPeriodChoice[];
        suggested_period: string | null;
        can_create: boolean;
    }
    interface ICreate {
        period_code: string;
        replaces_id?: string | null;
        note?: string | null;
    }
    interface IUpdate {
        note: string | null;
        content_version: number;
    }
    interface IRecalculate {
        content_version?: number;
    }
    interface ISubmit extends IAccounting.INote {
        content_version?: number;
        mismatch_reason?: string | null;
    }
    interface IApprove extends IAccounting.INote {
        content_version: number;
        mismatch_reason?: string | null;
    }
    interface ILocked {
        code: string;
        period_code: string | null;
        staff_ids: string[];
        count: number | null;
        invoices: string[];
        year: number | null;
        reason: string | null;
        document_types: string[];
    }
    interface IAction {
        code: string;
        locked: ILocked | null;
    }
    interface IBookPeriod {
        id: string | null;
        period_code: string | null;
        state: string;
        receiving_period_code: string | null;
        receiving_date: string | null;
        reopened: {
            reason: string;
            staff_ids: string[];
            document_types: string[];
            covers_declarations: boolean;
            covers_caller: boolean;
        } | null;
    }
    interface IDeclaration extends IPeriod, IDeadline {
        legal_name: string;
        tax_code: string | null;
        ledger_state: string;
        method: 'deduction' | 'direct';
        entry_date: string | null;
        computed_at: string;
        note: string | null;
        mismatch_reason: string | null;
        replaces: {
            id: string;
            voucher_no: string;
            reversed_at: string;
        } | null;
        replaced_by: {
            id: string;
            status: string;
        } | null;
        reversed: {
            at: string;
            by: string;
            reason: string | null;
        } | null;
        book_period: IBookPeriod;
        single_person: boolean;
        approver_ids: string[];
        maker_entered_invoices: number;
        changed: IFigures.IChanged | null;
        invoices_without_amounts?: IFigures.IInvoicesWithoutAmounts;
        figures: IFigures.IFigures;
        reconciliation: IFigures.IReconciliation | null;
        entry: IFigures.IEntry;
        to_do: {
            orders_without_invoice: number | null;
            purchase_invoices_waiting: number | null;
            queue_rows: number | null;
            reductions_without_invoice: number | null;
        };
        xml_format: string | null;
        actions: IAction[];
    }
    interface IDetail extends IAccountingVoucher.IDetail {
        declaration: IDeclaration;
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        address: string | null;
        voucher: IDetail;
    }
    interface IExportQuery extends IAccounting.IScopeQuery {
        format?: string;
        parts?: string;
    }
    interface IXml {
        file_name: string;
        format_version: string;
        content: string;
    }
}
