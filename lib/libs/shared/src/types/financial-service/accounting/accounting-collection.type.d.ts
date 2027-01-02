import { tags } from 'typia';
import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingCollection {
    interface IQuery extends IAccounting.IPageQuery {
        quick?: string;
        aging?: string;
        assignee?: string;
        branch_id?: string;
        partner_uuid?: string;
        q?: string;
    }
    interface IDocument {
        debt_id: string;
        item_no: string | null;
        due_date: string | null;
        remaining: string;
        branch_id?: string | null;
    }
    interface IMay {
        log: boolean;
        delete: boolean;
        cancel: boolean;
    }
    interface IRow {
        id: string;
        code: string;
        task_id: string | null;
        status: string;
        origin: string;
        legal_entity_id: string;
        branch_id: string | null;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        covers_customer: boolean;
        documents: IDocument[];
        overdue_amount: string;
        open_amount: string;
        oldest_due: string | null;
        aging: string | null;
        last_result: string | null;
        last_contact_on: string | null;
        promise_on: string | null;
        promise_amount: string | null;
        next_reminder_on: string | null;
        assignee_id: string | null;
        contact_count: number;
        may: IMay;
    }
    interface ICard {
        amount: string;
        count: number;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        open_count: number;
        cards: {
            overdue: ICard;
            due_soon: ICard;
            promise_today: ICard;
            disputed: ICard;
        };
        today: string;
        ledger_state: string;
        partners_unavailable: boolean;
        log_people: string[];
    }
    interface IEvent {
        id: string;
        kind: string;
        actor_id: string | null;
        at: string;
        milestone: string | null;
        channel: string | null;
        contact_on: string | null;
        result: string | null;
        promise_on: string | null;
        promise_amount: string | null;
        note: string | null;
    }
    interface IDetail extends IRow {
        events: IEvent[];
    }
    interface ICustomerQuery extends IAccounting.IScopeQuery {
        q?: string;
    }
    interface ICustomer {
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        open_amount: string;
        documents: IDocument[];
    }
    interface IContact {
        channel: string;
        contact_on: string;
        result: string;
        promise_on?: string | null;
        promise_amount?: string | null;
        note?: (string & tags.MaxLength<1000>) | null;
    }
    interface ICreate extends IContact {
        partner_uuid: string;
        debt_ids?: Array<string> & tags.MaxItems<100>;
    }
    interface ISaved {
        id: string;
        code: string;
        task_id: string | null;
        status: string;
        due_on: string;
    }
}
