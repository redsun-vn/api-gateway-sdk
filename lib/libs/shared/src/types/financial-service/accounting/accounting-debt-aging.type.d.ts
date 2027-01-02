import { IAccounting } from './accounting-common.type';
import { IAccountingDebt } from './accounting-debt.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDebtAging {
    interface IPlaceQuery extends IAccounting.IPageQuery {
        side?: 'receivable' | 'payable';
        as_of?: string;
        scope?: string;
        branch_id?: string;
        assignee?: string;
        overdue?: string;
    }
    export interface IQuery extends IPlaceQuery {
        view?: string;
        q?: string;
        due7?: string;
        sort?: string;
        dir?: string;
    }
    export interface IItemQuery extends IPlaceQuery {
        partner?: string;
        aging?: string;
    }
    export interface IAmounts {
        outstanding: string;
        overdue: string;
        not_due: string;
        d1_30: string;
        d31_60: string;
        d61_90: string;
        over_90: string;
    }
    export interface IRow extends IAmounts {
        next_due: string | null;
        partners: number;
        partner_uuid: string | null;
        partner: IAccountingOpenItem.IPartner | null;
        assignee_id: string | null;
    }
    export interface ICheck {
        kind: string;
        account_code?: string;
        ledger?: string;
        listed?: string;
        difference?: string;
        unposted?: IAccountingDebt.IUnposted;
        rest?: string;
        advance?: string;
        awaiting_invoice?: string | null;
        branch_id?: string;
        paid_for_others?: string;
        paid_by_others?: string;
        book?: string | null;
    }
    export interface IReport extends IAccounting.IPage {
        side: string;
        view: string;
        as_of: string;
        is_future: boolean;
        figures: IAmounts & {
            due_soon: string;
            overdue_partners: number;
            missing_due_dates: number;
        };
        rows: IRow[];
        sum: IAmounts;
        partners_unavailable: boolean;
        check: ICheck | null;
    }
    export interface IItem {
        debt_id: string;
        instalment_id: string;
        line_no: number;
        item_no: string | null;
        partner_uuid: string | null;
        partner: IAccountingOpenItem.IPartner | null;
        document_date: string;
        due_date: string | null;
        is_due_missing: boolean;
        days_overdue: number;
        paid: string;
        remaining: string;
        currency?: string | null;
        foreign_remaining?: string | null;
        source: string | null;
        source_id: string | null;
        voucher_kind: string | null;
        voucher_id: string | null;
        is_opening: boolean;
    }
    export interface IItems extends IAccounting.IPage {
        rows: IItem[];
        remaining: string;
    }
    export {};
}
