import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDebtAssignment {
    interface IQuery extends IAccounting.IPageQuery {
        side?: string;
        quick?: string;
        q?: string;
        assignee?: string;
        has_debt?: string;
        branch_id?: string;
    }
    interface IDocumentQuery extends IAccounting.IScopeQuery {
        side?: string;
        partner_uuid: string;
    }
    interface IHistoryQuery extends IAccounting.IPageQuery {
        side?: string;
        partner_uuid?: string;
        actor_id?: string;
        from?: string;
        to?: string;
    }
    interface ILine {
        partner_uuid: string;
        debt_id: string | null;
        staff_id: string | null;
        assignment_id: string | null;
    }
    interface IAssign {
        side: 'receivable' | 'payable';
        effective_from?: string;
        note?: string | null;
        lines: Array<Omit<ILine, 'debt_id'> & {
            debt_id?: string | null;
        }>;
    }
    interface IAssigned {
        changed: number;
        lines: ILine[];
    }
    interface IRow {
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        outstanding: string;
        assignment_id: string | null;
        staff_id: string | null;
        effective_from: string | null;
        assigned_by: string | null;
        upcoming: {
            staff_id: string | null;
            effective_from: string;
        } | null;
        document_count: number;
        is_active: boolean;
    }
    interface IList extends IAccounting.IPage {
        rows: IRow[];
        figures: {
            assigned: number;
            unassigned: number | null;
            unassigned_outstanding: string;
        };
        has_branch: boolean;
        partners_unavailable: boolean;
        eligible_staff: string[];
        is_alone: boolean;
    }
    interface IDocument {
        debt_id: string;
        item_no: string | null;
        due_date: string | null;
        remaining: string;
        staff_id: string | null;
        assignment_id: string | null;
    }
    interface IHistoryRow {
        id: string;
        side: string;
        partner_uuid: string;
        partner: IAccountingOpenItem.IPartner | null;
        debt_id: string | null;
        debt_no: string | null;
        before_staff_id: string | null;
        staff_id: string | null;
        effective_from: string;
        note: string | null;
        assigned_by: string | null;
        assigned_at: string;
    }
    interface IHistory extends IAccounting.IPage {
        rows: IHistoryRow[];
    }
}
