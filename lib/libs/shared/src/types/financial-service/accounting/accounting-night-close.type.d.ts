import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingNightClose {
    interface IQuery extends IAccounting.IPageQuery {
        branch_id?: string;
        from?: string;
        to?: string;
    }
    interface IProperty {
        branch_id: string;
        name: string | null;
        is_connected: boolean;
    }
    interface IRoom {
        stay_row_id: string;
        room: string | null;
        guest_name: string | null;
        night_no: number;
        net_amount: string;
        tax_amount: string;
        is_invoiced: boolean;
    }
    interface INextDay {
        business_date: string | null;
        state: 'ready' | 'all_closed' | 'no_list' | 'unknown_stays' | 'period_locked';
        period_code: string | null;
        room_count: number;
        invoiced_count: number;
        net_amount: string;
        tax_amount: string;
        rooms: IRoom[];
        missing_stay_ids: string[];
    }
    interface IRow {
        id: string;
        branch_id: string;
        branch_name: string | null;
        business_date: string;
        room_count: number;
        net_amount: string;
        tax_amount: string;
        is_posted: boolean;
        waiting_reason: string | null;
        closed_by: string;
        closed_at: string;
    }
    interface IList extends IAccounting.IPage {
        ledger_state: 'not_enabled' | 'trial' | 'official';
        today: string;
        has_package: boolean;
        properties: IProperty[];
        branch_id: string | null;
        next_day: INextDay | null;
        can_close: boolean;
        closer_ids: string[];
        rows: IRow[];
        totals: {
            room_count: number;
            net_amount: string;
            tax_amount: string;
        };
    }
    interface IEntryLine {
        account_code: string;
        account_name: string;
        debit: string;
        credit: string;
    }
    interface IDetail extends IRow {
        invoiced_count: number;
        note: string | null;
        rooms: IRoom[];
        entry_lines: IEntryLine[] | null;
    }
    interface IClose {
        branch_id: string;
        business_date: string;
        note?: string | null;
    }
    interface IClosed {
        result: 'closed' | 'already_closed';
        id: string;
        business_date: string;
        room_count: number;
        net_amount: string;
        tax_amount: string;
        closed_by: string;
        closed_at: string;
        waiting_count: number;
    }
}
