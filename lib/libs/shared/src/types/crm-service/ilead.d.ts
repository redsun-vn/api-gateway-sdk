import { tags } from 'typia';
import { BaseResponse, IQuery, IResponsePagination } from '../common.type';
import { ICrmAiAssist } from './iai-assist';
import { CrmLeadSource, CrmLeadStatus, CrmBantClassification } from '../../enum/crm-service/lead';
import { CrmSlaPriority } from '../../enum/crm-service/sla';
export declare namespace ICrmLead {
    interface ICreate {
        idempotency_key?: string & tags.MaxLength<100>;
        branch_id?: number | null;
        source: CrmLeadSource;
        source_ref?: string;
        name: string & tags.MinLength<1> & tags.MaxLength<255>;
        email?: string & tags.Format<'email'>;
        phone?: string & tags.MaxLength<50>;
        company_name?: string;
        is_company?: boolean;
        note?: string;
        owner_id?: number | null;
        custom_fields?: Record<string, unknown>;
        assign_reason?: string;
        force_create?: boolean;
        force_create_reason?: string;
        intended_pipeline_id?: number | null;
        team_id?: number | string | null;
        sla_priority?: CrmSlaPriority;
        tags?: string[];
    }
    type ICreateWithAiPrefill = ICreate & IStaffConsent & {
        ai_prefill?: ICrmAiAssist.IPrefillCommitRef;
    };
    interface IStaffConsent {
        accepts_marketing?: boolean;
        consent_text_version?: string & tags.MinLength<1> & tags.MaxLength<32>;
    }
    type IUpdate = Partial<Omit<ICreate, 'owner_id' | 'force_create' | 'force_create_reason' | 'team_id' | 'idempotency_key'>> & {
        owner_id?: number | string | null;
    };
    interface IAssignTeam {
        lead_id: number | string;
        team_id: number | string | null;
    }
    interface IAssignTeamResponse {
        lead_id: number | string;
        team_id: number | string | null;
        needs_reassignment: boolean;
    }
    interface IDuplicateLeadError {
        code: 'duplicate_lead_phone';
        existing: {
            lead_id: number;
            name: string;
            owner_id: number | null;
            status: CrmLeadStatus;
            created_at: string;
        };
        hint: string;
    }
    interface ICampaignRef {
        id: number;
        root_id: number;
        name: string;
        code: string;
    }
    interface ICrmLeadResponse extends BaseResponse {
        campaign?: ICampaignRef | null;
        shop_id: number | string;
        branch_id?: number | string | null;
        source: CrmLeadSource;
        source_ref?: string | null;
        name: string;
        email?: string | null;
        phone?: string | null;
        company_name?: string | null;
        is_company?: boolean;
        note?: string | null;
        score: number;
        score_breakdown?: Record<string, unknown> | null;
        bant_score: number;
        bant_budget_score: number;
        bant_authority_score: number;
        bant_need_score: number;
        bant_timeline_score: number;
        bant_classification: CrmBantClassification;
        bant_computed_at?: string | null;
        authority_warning: boolean;
        bant_breakdown?: Record<string, unknown> | null;
        status: CrmLeadStatus;
        sla_priority?: CrmSlaPriority;
        owner_id?: number | string | null;
        converted_partner_uuid?: string | null;
        converted_opportunity_id?: number | string | null;
        custom_fields?: Record<string, unknown> | null;
        tags?: string[] | null;
        needs_reassignment?: boolean;
        intended_pipeline_id?: number | string | null;
        assigned_at?: string | null;
        first_responded_at?: string | null;
    }
    interface IAssign {
        owner_id: number;
        reason?: string;
    }
    interface IMerge {
        source_lead_id: number;
    }
    interface IBulkAssign {
        lead_ids: Array<number> & tags.MinItems<1> & tags.MaxItems<100>;
        owner_id: number;
        reason?: string;
    }
    interface IBulkAssignResponse {
        success: boolean;
        count: number;
        lead_ids: Array<number>;
    }
    interface IQualify {
        create_opportunity?: boolean;
        pipeline_id?: number;
        initial_stage_id?: number;
        expected_value?: number;
        expected_close_date?: string & tags.Format<'date'>;
    }
    interface ISetUnqualified {
        unqualified: boolean;
    }
    interface IQualifyResponse {
        lead: ICrmLeadResponse;
        partner_uuid: string;
        opportunity_id?: number | null;
    }
    interface IImportEntry extends Omit<ICreate, 'shop_id'> {
        _row_index?: number;
        accepts_marketing?: boolean | string | null;
        consented_at?: string | null;
        consent_text_version?: string & tags.MinLength<1> & tags.MaxLength<32>;
    }
    type OnDuplicateMode = 'reject' | 'skip' | 'update_existing' | 'force_create';
    interface IImportRequest {
        leads: Array<IImportEntry> & tags.MinItems<1> & tags.MaxItems<500>;
        file_name?: string & tags.MaxLength<255>;
        options?: {
            skip_workflow_rules?: boolean;
            on_duplicate?: OnDuplicateMode;
            force_create_reason?: string;
        };
    }
    type ImportAssignOrigin = 'workflow_rule' | 'auto_round_robin' | 'unassigned' | 'manual' | 'creator';
    interface IImportRowResult {
        row_index: number | string;
        status: 'created' | 'skipped' | 'updated' | 'failed';
        lead_id?: number | string;
        duplicate_of_lead_id?: number | string;
        owner_id?: number | string | null;
        origin?: ImportAssignOrigin;
        action_taken?: string;
        error_code?: string;
        error_message?: string;
        error_fields?: string[];
    }
    interface IImportResponse {
        success_count: number;
        error_count: number;
        duplicate_warning_count: number;
        duplicate_skip_count: number;
        duplicate_update_count: number;
        duplicate_force_created_count: number;
        results: IImportRowResult[];
    }
    interface IScoreRecomputeResponse {
        score: number;
        breakdown: Record<string, unknown>;
    }
    interface IBantRecomputeResponse {
        bant_score: number;
        classification: CrmBantClassification;
        authority_warning: boolean;
        breakdown: Record<string, unknown>;
    }
    type ILeadResponse = ICrmLeadResponse;
    interface IListQuery {
        pagination?: unknown;
        filters?: unknown;
        sort?: unknown;
        search?: unknown;
    }
    interface IScopedListQuery extends IQuery {
        digest_date?: string;
        digest_bucket?: string;
    }
    interface IScopedListResponse extends IResponsePagination<ICrmLeadResponse> {
        digest_snapshot_unavailable?: boolean;
    }
    interface IDigestBacklogResolveResult {
        available: boolean;
        ids: number[];
    }
    interface IAwaitingFirstResponseInput {
        shop_id: number | string;
        scoped_owner_ids?: number[] | null;
        owner_id?: number | string;
        page_size?: number;
    }
    interface IAwaitingFirstResponseItem {
        id: number | string;
        name: string;
        phone: string | null;
        email: string | null;
        status: CrmLeadStatus;
        source: CrmLeadSource;
        owner_id: number | string | null;
        score: number;
        bant_score: number;
        bant_classification: CrmBantClassification;
        assigned_at: Date | string | null;
        created_at: Date | string;
        updated_at: Date | string;
    }
    interface IAwaitingFirstResponseResponse {
        items: IAwaitingFirstResponseItem[];
        total: number;
    }
    interface ISlaDueQuery {
        limit?: number & tags.Type<'int32'> & tags.Minimum<1> & tags.Maximum<20>;
    }
    interface ISlaDueRpcInput {
        shop_id: number | string;
        viewer_staff_id: number | string;
        limit?: number;
    }
    type SlaDueStatus = 'on_time' | 'warning' | 'breached';
    interface ISlaDueItem {
        lead_id: number | string;
        name: string | null;
        status: SlaDueStatus;
        remaining_business_minutes: number;
        started_at: Date | string;
    }
    interface ISlaDueResponse {
        total: number;
        items: ISlaDueItem[];
    }
}
