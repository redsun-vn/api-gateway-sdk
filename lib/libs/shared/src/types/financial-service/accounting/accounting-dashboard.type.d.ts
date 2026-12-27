import { IAccounting } from './accounting-common.type';
export declare namespace IAccountingDashboard {
    export interface IQuery extends IAccounting.IScopeQuery {
        viewpoint?: string;
        branch_id?: string;
        from?: string;
        to?: string;
    }
    export interface IScope {
        kind: string;
        names: string[];
    }
    interface IBlock {
        scope: IScope;
    }
    interface IPeriod {
        id: string;
        period_code: string;
        end_date: string;
        state: string;
    }
    export interface IWorkItem {
        object: string;
        id: string;
        type: string | null;
        number: string | null;
        legal_entity_id: string | null;
        branch_id: string | null;
        period_code: string | null;
        amount: string | null;
        amount_hidden: boolean;
        is_payroll: boolean;
        person: string | null;
        since: string | null;
        blocking: boolean;
        detail: string | null;
    }
    export interface IWorkCard {
        kind: string;
        count: number;
        legal_entity_id: string | null;
        overdue: number;
        amount: string | null;
        amount_excludes_hidden: boolean;
        blocking: number;
        period_codes: string[];
        only: string[];
        items: IWorkItem[];
    }
    export interface IWork {
        is_audit: boolean;
        single_person: boolean;
        cards: IWorkCard[];
    }
    export interface ITeamDocument extends IWorkItem {
        resource_code: string;
        record_id: string;
        sees_record: boolean;
        approvers: string[];
    }
    export interface ITeam extends IBlock {
        members: string[] | null;
        shows_waiting: boolean;
        shows_rejected: boolean;
        people: Array<{
            staff_id: string;
            waiting: number;
            rejected: number;
        }>;
        documents: {
            total: number;
            rows: ITeamDocument[];
        } | null;
    }
    export interface ICondition {
        code: string;
        name: string | null;
        count: number | null;
        text: string;
    }
    export interface IAlert {
        kind: string;
        legal_entity_id: string;
        legal_name?: string;
        period_id?: string | null;
        period_code?: string | null;
        count?: number;
        official_requested?: boolean;
        missing?: ICondition[];
    }
    export interface IDashboard {
        viewpoint: string;
        viewpoints: string[];
        work: IWork;
        team: ITeam | null;
        periods: (IBlock & {
            rows: Array<{
                legal_entity_id: string;
                legal_name: string;
                ledger_state: string;
                official_requested: boolean;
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
        alerts: IAlert[];
    }
    export {};
}
