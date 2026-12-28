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
    }
    interface INamedLine {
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
    }
}
