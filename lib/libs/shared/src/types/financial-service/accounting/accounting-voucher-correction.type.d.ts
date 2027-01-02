import { IAccountingApprovalLevel } from './accounting-approval-level.type';
import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingVoucherCorrection {
    interface IReverse extends IAccounting.IReason {
        kind: 'reversal' | 'replacement';
    }
    interface IApprove extends IAccounting.INote {
        content_version?: number;
    }
    interface IReversed {
        replacement_id: string | null;
        replacement_status?: string | null;
    }
    interface IRequested extends IAccounting.IApprovers {
        request_id: string | null;
        correction_no: string | null;
        replacement_id: string | null;
    }
    interface IApproved {
        replacement_id: string | null;
        replacement_status?: string | null;
    }
    interface ICorrection extends IAccounting.IApprovers {
        id: string;
        request_code: string;
        correction_no: string | null;
        gate_code: string;
        kind: string | null;
        replacement_id: string | null;
        requested_by: string;
        requested_at: string;
        note: string | null;
        current_level?: number;
        total_levels?: number;
        steps?: IAccountingApprovalLevel.IStep[];
    }
}
