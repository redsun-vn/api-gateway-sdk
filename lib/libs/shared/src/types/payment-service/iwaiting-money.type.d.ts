import { tags } from 'typia';
export declare namespace IWaitingMoney {
    interface IQuery {
        kind?: 'short' | 'excess' | 'late';
        status?: 'waiting' | 'resolved';
        page?: number & tags.Type<'uint32'>;
        limit?: number & tags.Type<'uint32'>;
    }
    interface IDecision {
        at: string;
        staff_id: string;
        resolution: string;
        amount: number;
        note: string;
        target?: string | null;
        target_id?: string | null;
        from_payment_id?: string | null;
    }
    interface IItem {
        kind: string;
        transaction_id?: string | null;
        payment_id?: string | null;
        payment_code?: string | null;
        target?: string | null;
        target_id?: string | null;
        reason?: string | null;
        status: string;
        provider?: string | null;
        provider_transaction_id?: string | null;
        account_number?: string | null;
        payable_amount?: number | null;
        received_amount: number;
        waiting_amount: number;
        received_at: string;
        actions: string[];
        decisions: IDecision[];
    }
    interface IResolve {
        resolution: 'refund' | 'prepaid' | 'attach';
        note: string & tags.MinLength<1>;
        target?: 'order' | 'debt';
        target_id?: number | string;
    }
    interface IResolved {
        transaction_id: string;
        status: string;
        reason?: string | null;
        waiting_amount: number;
        decisions: IDecision[];
    }
}
