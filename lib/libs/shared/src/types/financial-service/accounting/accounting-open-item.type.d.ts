import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingOpenItem {
    interface IPartner {
        name: string | null;
        code: string | null;
        tax_code: string | null;
        phone: string | null;
    }
    interface ILineCreate {
        debt_id?: string | null;
        instalment_id?: string | null;
        advance_id?: string | null;
        amount: string;
        foreign_amount?: string | null;
    }
    interface INamedLine extends IAccounting.IForeign {
        debt_id: string | null;
        instalment_id: string | null;
        advance_id: string | null;
        amount: string;
        item_no: string | null;
        item_side: string;
        item_kind: string;
        document_date: string | null;
        due_date: string | null;
    }
    interface IItem {
        item_type: string;
        debt_id: string | null;
        instalment_id: string | null;
        advance_id: string | null;
        side: string;
        kind: string;
        pocket: string | null;
        legal_entity_id: string;
        branch_id: string | null;
        partner_uuid: string | null;
        item_no: string | null;
        document_date: string;
        line_no: number;
        due_date: string | null;
        original_due_date: string | null;
        amount: string;
        used: string;
        remaining: string;
        posting_state: string;
        source_kind: string | null;
        source_id: string | null;
        deposit_id: string | null;
        order_id: string | null;
        held: string;
        held_by: string[];
        available: string;
        currency?: string | null;
        exchange_rate?: string | null;
        foreign_amount?: string | null;
        foreign_used?: string | null;
        foreign_remaining?: string | null;
        foreign_held?: string | null;
        foreign_available?: string | null;
    }
}
