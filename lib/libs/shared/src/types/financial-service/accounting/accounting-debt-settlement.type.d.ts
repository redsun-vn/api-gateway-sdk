import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
import { IAccountingVoucher } from './accounting-voucher.type';
export declare namespace IAccountingDebtSettlement {
    type Kind = 'offset' | 'applyPrepayment';
    interface IQuery extends IAccountingVoucher.IQuery {
        partner_uuid?: string;
    }
    interface ICreate {
        kind: Kind;
        partner_uuid: string;
        partner_name?: string | null;
        posting_date: string;
        document_date?: string;
        branch_id?: string | null;
        description?: string;
        voucher_no?: string;
        debt_lines: IAccountingOpenItem.ILineCreate[];
    }
    interface IUpdate extends ICreate {
        content_version: number;
    }
    interface IRow extends IAccountingVoucher.IRow {
        kind: string | null;
        partner_uuid: string | null;
        partner_name: string | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        counts: Record<string, number>;
    }
    interface IItem extends IAccountingOpenItem.IItem {
        place: string;
        order_code: string | null;
        deposit_code: string | null;
        order_only: boolean;
        locked: string | null;
    }
    interface IDebtLine extends IAccountingOpenItem.INamedLine, Partial<Pick<IItem, 'side' | 'kind' | 'branch_id' | 'used' | 'remaining' | 'held' | 'held_by' | 'available' | 'posting_state' | 'source_kind' | 'source_id' | 'deposit_id' | 'order_id' | 'order_code' | 'deposit_code' | 'order_only' | 'locked' | 'foreign_used' | 'foreign_remaining' | 'foreign_held' | 'foreign_available'>> {
        place: string;
    }
    interface IPartnerEdit {
        edited_at: string;
        edited_by: string;
        partner_id: string | null;
    }
    interface IDetail extends IAccountingVoucher.IDetail {
        debt_lines: IDebtLine[];
        partner_edit?: IPartnerEdit | null;
    }
    interface IPrint {
        header: IAccounting.IExportHeader;
        voucher: IDetail;
    }
    interface IPartnerQuery extends IAccounting.IScopeQuery {
        kind: string;
    }
    interface IPartners {
        rows: Array<{
            partner_uuid: string;
            partner_name: string | null;
            left: string;
            right: string;
        }>;
    }
    interface IItemQuery extends IPartnerQuery {
        partner_uuid: string;
        voucher_id?: string;
    }
    interface IItems {
        left: IItem[];
        right: IItem[];
        has_guarantee: boolean;
    }
    interface IPreview {
        total: string;
        lines: Array<IAccounting.IMoney & {
            currency?: string | null;
            foreign_amount?: string | null;
            exchange_rate?: string | null;
            ledger_account_id: string;
            account_code: string | null;
            account_name: string | null;
            description?: string | null;
            partner_uuid?: string | null;
        }>;
    }
}
