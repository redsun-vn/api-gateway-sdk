export declare namespace IAccountingVoucherTemplate {
    interface ITemplate {
        id: string;
        name: string;
        description: string | null;
        purpose: string;
        lines: Array<{
            ledger_account_id: string;
            debit?: string | null;
            credit?: string | null;
            description?: string | null;
            branch_id?: string | null;
            department_id?: string | null;
            partner_uuid?: string | null;
            dimensions?: Record<string, any> | null;
        }>;
        is_payroll: boolean;
        created_by: string;
        created_at: string;
        copy_locked: boolean;
    }
    interface ICreate {
        voucher_id: string;
        name: string;
    }
}
