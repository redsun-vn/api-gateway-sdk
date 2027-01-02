export declare namespace IAccountingApprovalLevel {
    interface ICondition {
        field: string;
        op: string;
        value: string | string[];
    }
    interface ILevel {
        condition: ICondition | null;
        approver_staff_ids: string[] | null;
        due_hours: number | null;
    }
    interface IDelegate {
        staff_id: string;
        delegator_id: string;
        delegation_id: string;
        delegation_no: string;
    }
    interface IStep {
        level_no: number;
        status: string;
        approvers: string[];
        decided_by: string | null;
        decided_at: string | null;
        note: string | null;
        on_behalf_of: string | null;
        delegation_no: string | null;
        due_at: string | null;
        overdue: boolean;
    }
    interface INext {
        current_level: number;
        total_levels: number;
        approvers: string[];
    }
}
