import { IAccounting } from './accounting-common.type';
import { IAccountingOpenItem } from './accounting-open-item.type';
export declare namespace IAccountingDashboard {
    export interface IQuery extends IAccounting.IScopeQuery {
        viewpoint?: string;
        branch_id?: string;
        from?: string;
        to?: string;
        previous_from?: string;
        previous_to?: string;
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
        shows_to_confirm?: boolean;
        shows_overdue_debts?: boolean;
        people: Array<{
            staff_id: string;
            waiting: number;
            rejected: number;
            to_confirm?: number;
            overdue_debts?: number;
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
        types?: Array<{
            type: string;
            count: number;
        }>;
    }
    export interface IClosingStep {
        no: number;
        code: string;
        status: string;
        is_machine: boolean;
        checked_at: string | null;
        role: string | null;
        assignee_id: string | null;
        marked_by: string | null;
    }
    export interface IClosing extends IBlock {
        rows: Array<{
            legal_entity_id: string;
            legal_name: string;
            period_id: string;
            period_code: string;
            done: number | null;
            total: number | null;
            overdue_days: number;
            sources: Array<{
                code: string;
                name: string;
                until: string | null;
            }>;
            steps: IClosingStep[];
        }>;
    }
    export interface IAlert {
        kind: string;
        legal_entity_id: string | null;
        legal_name?: string;
        name?: string;
        amount?: string;
        period_id?: string | null;
        period_code?: string | null;
        count?: number;
        official_requested?: boolean;
        missing?: ICondition[];
    }
    export interface IFund {
        id: string;
        legal_entity_id: string;
        name: string;
        type: string;
        branch_id: string | null;
        opening: string;
        money_in: string;
        money_out: string;
        closing: string;
        waiting: number;
        gap: string;
        has_keeper: boolean;
    }
    export interface IMoney extends IBlock {
        flow_scope: IScope;
        flow_basis: string;
        as_of: string;
        provisional: boolean;
        unofficial: boolean;
        kinds: string[];
        kept: boolean;
        balance: string;
        previous_balance: string;
        money_in: string;
        money_out: string;
        previous_in: string | null;
        previous_out: string | null;
        waiting: number;
        funds: IFund[];
        alerts: Array<{
            legal_entity_id: string;
            name: string;
            kind: string;
        }>;
        without_keeper: {
            count: number;
            balance: string;
        };
        days: Array<{
            day: string;
            money_in: string;
            money_out: string;
        }>;
    }
    export interface IDebtSide extends IBlock {
        as_of: string;
        provisional: boolean;
        unofficial: boolean;
        outstanding: string;
        overdue: string;
        due_soon: string;
        not_due: string;
        d1_30: string;
        d31_60: string;
        d61_90: string;
        over_90: string;
        overdue_debts: number;
        previous_outstanding: string | null;
        partners: Array<{
            partner_uuid: string;
            outstanding: string;
            overdue: string;
            next_due: string | null;
            partner: IAccountingOpenItem.IPartner | null;
        }>;
        followers: Array<{
            staff_id: string | null;
            overdue: string;
            debts: number;
        }> | null;
    }
    export interface IStock extends IBlock {
        status: string;
        has_pending: boolean;
        ledger_value: string;
        stock_value: string;
        difference: string;
        previous_value: string | null;
        documents: number;
        unofficial: boolean;
        as_of: string;
        legal_entity_ids: string[];
    }
    export interface ICounted {
        count: number;
        amount: string;
    }
    export interface IDailyReport {
        day: string;
        rows: Array<{
            legal_entity_id: string;
            legal_name: string;
            verified: ICounted;
            not_accepted: ICounted;
            waiting: ICounted & {
                over_one_day: number;
                sources: Array<ICounted & {
                    source_kind: string;
                    over_one_day: number;
                }>;
            };
            confirmed_alone: ICounted;
            credit_released?: ICounted;
            credit_stale?: ICounted;
        }>;
    }
    export interface IResultFigure extends IBlock {
        amount: string;
        previous_amount: string | null;
        unofficial: boolean;
        source: string;
        legal_entity_ids: string[];
        accounts: Array<{
            legal_entity_id: string;
            ledger_account_id: string;
            account_code: string;
            account_name: string;
            amount: string;
        }>;
    }
    export interface ITaxFigure extends IBlock {
        legal_entity_id: string;
        legal_name: string;
        output_tax: string;
        input_tax: string;
        amount: string;
        previous_amount: string | null;
        unofficial: boolean;
    }
    export interface IResults {
        revenue: IResultFigure | null;
        gross_profit: IResultFigure | null;
        profit: IResultFigure | null;
        entity_only_hidden: boolean;
        taxes: ITaxFigure[];
    }
    export interface IPayrollFigure extends IBlock {
        period_code: string;
        approved: string;
        paid: string | null;
        posted: string | null;
        previous_period_code: string;
        previous_approved: string | null;
        unofficial: boolean;
        legal_entity_ids: string[];
    }
    export interface IDepreciationFigure extends IBlock {
        amount: string;
        previous_amount: string | null;
        unofficial: boolean;
        legal_entity_ids: string[];
    }
    export interface ILateTransfers extends IBlock {
        count: number;
        amount: string;
        rows: Array<{
            id: string;
            legal_entity_id: string;
            transfer_no: string;
            amount: string;
            sent_on: string;
            days_in_transit: number;
            from_name: string;
            to_name: string;
        }>;
    }
    export interface IDashboard {
        money?: IMoney | null;
        late_transfers?: ILateTransfers | null;
        debts?: {
            receivable: IDebtSide | null;
            payable: IDebtSide | null;
        } | null;
        daily_report?: IDailyReport | null;
        stock?: IStock | null;
        results?: IResults | null;
        closing?: IClosing | null;
        payroll?: IPayrollFigure | null;
        depreciation?: IDepreciationFigure | null;
        entity_figures_hidden?: boolean;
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
