import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingDashboard {
    export interface IQuery extends IAccounting.IScopeQuery {
        viewpoint?: string;
        branch_id?: string;
        from?: string;
        to?: string;
    }
    interface IBlock {
        scope: {
            kind: string;
            names: string[];
        };
    }
    interface IPeriod {
        id: string;
        period_code: string;
        end_date: string;
        state: string;
    }
    export interface IDashboard {
        viewpoint: string;
        viewpoints: string[];
        periods: (IBlock & {
            rows: Array<{
                legal_entity_id: string;
                legal_name: string;
                ledger_state: string;
                current: IPeriod | null;
                last_locked: {
                    id: string;
                    period_code: string;
                } | null;
                ended_not_locked: number;
            }>;
        }) | null;
        posting_queue: (IBlock & {
            open: number;
            blocking: number;
            by_reason: Array<{
                reason_code: string;
                name: string;
                blocking: boolean;
                count: number;
            }>;
            blocking_by_period: Array<{
                legal_entity_id: string;
                period_id: string | null;
                period_code: string | null;
                count: number;
            }>;
        }) | null;
        approvals: (IBlock & {
            waiting_for_me: number;
            sent_by_me: number;
            count?: number;
            waiting_7_days?: number;
            amount?: string | null;
            amount_excludes_hidden?: boolean;
            by_maker?: Array<{
                staff_id: string;
                count: number;
            }>;
        }) | null;
        my_documents: (IBlock & {
            types: string[];
            rows: Array<{
                type: string;
                status: string;
                count: number;
            }>;
        }) | null;
        alerts: Array<{
            kind: string;
            legal_entity_id: string;
            legal_name?: string;
            period_id?: string | null;
            period_code?: string | null;
            count?: number;
        }>;
    }
    export {};
}
