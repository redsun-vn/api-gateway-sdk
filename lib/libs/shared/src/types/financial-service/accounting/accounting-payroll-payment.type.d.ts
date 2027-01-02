export declare namespace IAccountingPayrollPayment {
    interface IVoided {
        voucher_no: string;
    }
    interface IPayment {
        kind: string;
        month: number;
        year: number;
    }
    interface IGroup {
        kind: string;
        period: string;
        department_id: string | null;
        department_name: string | null;
        status: string;
        statuses: Array<{
            status: string;
            count: number;
        }>;
        count: number;
        amount: string | null;
    }
}
