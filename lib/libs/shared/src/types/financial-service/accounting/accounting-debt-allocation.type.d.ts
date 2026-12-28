import { IAccounting } from './accounting-common.type';
import { IAccountingDebtSettlement } from './accounting-debt-settlement.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDebtAllocation {
    interface IQuery extends IAccounting.IPageQuery {
        side?: string;
        partner_uuid: string;
        from?: string;
        to?: string;
    }
    interface IRow {
        source_kind: string;
        source_id: string;
        source_no: string | null;
        source_type: string | null;
        is_money: boolean;
        posting_date: string;
        branch_id: string | null;
        side: string;
        debt_id: string;
        debt_no: string | null;
        legal_entity_id: string;
        partner_uuid: string | null;
        amount: string;
        actor_id: string | null;
        is_moved: boolean;
        move_block: string | null;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        advances: IAccountingDebtSettlement.IItem[];
        has_open_debt: boolean;
        figures: {
            received: string;
            allocated: string;
            advance_left: string;
            non_cash: string;
        };
    }
    interface IMove extends IAccounting.IReason {
        source_kind: string;
        source_id: string;
        target_debt_id: string;
        amount: string;
    }
    interface IDebtState {
        debt_no: string | null;
        branch_id: string | null;
        paid: string;
        remaining: string;
    }
    interface IMoved {
        from: IDebtState;
        to: IDebtState;
    }
    interface IUseAdvance extends IAccounting.IReason {
        advance_id: string;
        debt_lines: IAccountingOpenItem.ILineCreate[];
    }
    interface IAdvanceUsed {
        debts: Array<IDebtState & {
            debt_id: string;
        }>;
        advance_left: string;
    }
}
