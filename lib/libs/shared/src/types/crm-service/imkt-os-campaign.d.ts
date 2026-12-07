import { tags } from 'typia';
type PositiveInt = number & tags.Type<'uint32'> & tags.Minimum<1>;
type Id = number | string;
type CalendarDay = string & tags.Pattern<'^\\d{4}-\\d{2}-\\d{2}$'>;
type Instant = string & tags.MaxLength<40>;
export declare namespace IMktOsCampaign {
    type Status = 'draft' | 'awaiting_approval' | 'running' | 'paused' | 'completed' | 'stopped' | 'detected';
    type AdPlatform = 'meta' | 'google' | 'tiktok' | 'other';
    interface IPageMeta {
        totalItems: number;
        itemCount: number;
        itemsPerPage: number;
        totalPages: number;
        currentPage: number;
    }
    interface ICampaign {
        id: Id;
        name: string;
        code: string;
        kind_code: string | null;
        kind_label: string | null;
        owner_id: Id | null;
        start_at: string | null;
        end_at: string | null;
        end_date: string | null;
        budget: string | null;
        budget_currency: string | null;
        status: Status;
        paused_at: string | null;
        stopped_at: string | null;
        code_locked_at: string | null;
        locked: boolean;
        lead_count: number | null;
        journey_count: number;
        created_at: string | null;
    }
    interface IListQuery {
        page?: PositiveInt;
        limit?: PositiveInt & tags.Maximum<100>;
        status?: string & tags.MaxLength<120>;
        kind_code?: string & tags.MaxLength<64>;
        owner_id?: PositiveInt;
        from?: Instant;
        to?: Instant;
        mine?: boolean;
        search?: string & tags.MaxLength<100>;
    }
    interface IListResponse {
        items: ICampaign[];
        meta: IPageMeta;
    }
    type FirstActivity = {
        type: 'journey_existing';
        run_id: PositiveInt;
    } | {
        type: 'ad_campaign';
        platform: AdPlatform;
        external_id?: string & tags.MaxLength<64>;
        name?: string & tags.MaxLength<255>;
    } | {
        type: 'lead_source';
    };
    interface ICreateRequest {
        name: string & tags.MinLength<1> & tags.MaxLength<255>;
        code?: string & tags.MinLength<1> & tags.MaxLength<200> & tags.Pattern<'^\\S+$'>;
        kind_code: string & tags.MinLength<1> & tags.MaxLength<64>;
        owner_id: PositiveInt;
        start_date?: CalendarDay;
        end_date?: CalendarDay | null;
        budget?: (number & tags.Minimum<0>) | null;
        budget_currency?: (string & tags.Pattern<'^[A-Z]{3}$'>) | null;
        client_request_id?: string & tags.MinLength<8> & tags.MaxLength<64>;
        first_activity?: FirstActivity;
    }
    interface IFirstActivityResult {
        status: 'ok' | 'failed';
        error_code: string | null;
        message: string | null;
    }
    interface ICreateResponse {
        campaign: ICampaign;
        first_activity: IFirstActivityResult | null;
        replayed: boolean;
    }
    interface IUpdateRequest {
        name?: string & tags.MinLength<1> & tags.MaxLength<255>;
        kind_code?: string & tags.MinLength<1> & tags.MaxLength<64>;
        owner_id?: PositiveInt;
        start_date?: CalendarDay;
        end_date?: CalendarDay | null;
        budget?: (number & tags.Minimum<0>) | null;
        budget_currency?: (string & tags.Pattern<'^[A-Z]{3}$'>) | null;
    }
    interface ILifecycleResponse {
        campaign: ICampaign;
        paused_journeys: number;
        resumed_journeys: number;
        stopped_journeys: number;
        cancelled_journeys: number;
    }
    interface IRenameCodeRequest {
        code: string & tags.MinLength<1> & tags.MaxLength<200>;
    }
    interface ICodeState {
        id: Id;
        code: string;
        code_locked_at: string | null;
        locked: boolean;
    }
    interface IClaimRequest {
        kind_code: string & tags.MinLength<1> & tags.MaxLength<64>;
        owner_id?: PositiveInt;
    }
    interface IAttachCodeRequest {
        code: string & tags.MinLength<1> & tags.MaxLength<200>;
    }
    interface IAttachAdCampaignRequest {
        platform: AdPlatform;
        external_id?: string & tags.MaxLength<64>;
        name?: string & tags.MaxLength<255>;
    }
    interface IAttachedChild {
        id: Id;
        code: string;
        code_type: 'utm' | 'ad_campaign';
        ad_platform: AdPlatform | null;
        name: string | null;
        attached_at: string | null;
    }
    interface IAttachResponse {
        campaign_id: Id;
        child: IAttachedChild;
        changed: boolean;
        adopted_detected: boolean;
    }
    interface IDetachResponse {
        campaign_id: Id;
        child: IAttachedChild;
        removed: boolean;
    }
    interface IJourneyAttachRequest {
        run_id: PositiveInt;
    }
    interface IJourneyLinkResponse {
        run_id: Id;
        marketing_campaign_id: Id | null;
        paused: boolean;
        released: boolean;
    }
    interface IKind {
        code: string;
        label: string;
        hidden: boolean;
        sort: number;
        is_default: boolean;
        in_use: number;
    }
    interface IKindAddRequest {
        label: string & tags.MinLength<1> & tags.MaxLength<60>;
    }
    interface IKindPatchRequest {
        label?: string & tags.MinLength<1> & tags.MaxLength<60>;
        hidden?: boolean;
    }
    interface IKindReorderRequest {
        codes: Array<string & tags.MinLength<1> & tags.MaxLength<64>> & tags.MaxItems<50>;
    }
    interface IWebhook {
        status: 'ready' | 'no_key';
        url: string | null;
        path: string;
        utm_campaign: string;
    }
    interface IAdSpendRow {
        target_id: string;
        campaign_external_id: string;
        campaign_name: string | null;
        platform: AdPlatform;
        method: string;
        currency: string;
        spend: string;
    }
    interface ICurrencyAmount {
        currency: string;
        amount: string;
    }
    interface IResultsQuery {
        campaign_ids?: string & tags.MaxLength<2400>;
        from: Instant;
        to?: Instant;
        include_unattached?: boolean;
    }
    interface ISourceCount {
        source: string;
        leads: number;
    }
    interface IJourneyGoal {
        journey_id: Id;
        goal_metric: string;
        goal_target: number | null;
    }
    interface ICampaignResults {
        campaign_id: Id | null;
        leads: number | null;
        leads_by_source: ISourceCount[] | null;
        returning_customers: number | null;
        opportunities: number | null;
        won: number | null;
        won_value: number | null;
        orders: number;
        order_revenue: number;
        revenue: number;
        message_cost: number;
        goals: IJourneyGoal[];
        ad_spend: ICurrencyAmount[] | null;
        spent: ICurrencyAmount[] | null;
    }
    interface IResultsResponse {
        items: ICampaignResults[];
        unattached: ICampaignResults | null;
        company_revenue: number | null;
        ads_available: boolean;
    }
    interface IActivityMetricsQuery {
        from?: Instant;
        to?: Instant;
    }
    interface ICodeMetrics {
        id: Id;
        code: string;
        name: string | null;
        code_type: 'utm' | 'ad_campaign';
        ad_platform: AdPlatform | null;
        is_root: boolean;
        leads: number | null;
        opportunities: number | null;
        won: number | null;
        won_value: number | null;
        ad_spend: ICurrencyAmount[] | null;
    }
    interface IJourneyMetrics {
        journey_id: Id;
        run_id: Id;
        name: string | null;
        status: string;
        reached: number;
        message_cost: number;
        orders: number;
        order_revenue: number;
    }
    interface IActivityMetrics {
        campaign_id: Id;
        codes: ICodeMetrics[];
        journeys: IJourneyMetrics[];
        ads_available: boolean;
    }
    type TaskStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
    type ActivityKind = 'code' | 'journey' | 'link';
    interface ITaskListQuery {
        status?: string & tags.MaxLength<80>;
        assignee_id?: PositiveInt;
        page?: PositiveInt;
        limit?: PositiveInt & tags.Maximum<100>;
    }
    type DescriptionFormat = 'plain' | 'html';
    type AttachmentKind = 'file' | 'link';
    interface ISubtaskRequest {
        subject: string & tags.MinLength<1> & tags.MaxLength<255>;
        assignee_id: PositiveInt;
        due_at: Instant;
        description?: string & tags.MaxLength<2000>;
        idempotency_key?: string & tags.MinLength<8> & tags.MaxLength<64>;
    }
    interface IAttachmentRequest {
        kind: AttachmentKind;
        file_id?: string & tags.MaxLength<40>;
        url?: string & tags.MaxLength<2048>;
        title?: string & tags.MaxLength<255>;
    }
    interface ITaskCreateRequest {
        assignee_id: PositiveInt;
        subject: string & tags.MinLength<1> & tags.MaxLength<255>;
        description?: string & tags.MaxLength<50000>;
        description_format?: DescriptionFormat;
        subtasks?: Array<ISubtaskRequest> & tags.MaxItems<20>;
        attachments?: Array<IAttachmentRequest>;
        priority?: 'low' | 'medium' | 'high';
        due_at: Instant;
        related_activity_type?: ActivityKind;
        related_activity_id?: PositiveInt;
        idempotency_key?: string & tags.MinLength<8> & tags.MaxLength<64>;
    }
    interface ITaskStatusRequest {
        status: TaskStatus;
        completion_notes?: string & tags.MaxLength<2000>;
        cancel_open_subtasks?: boolean;
    }
    interface ITaskUpdateRequest {
        subject?: string & tags.MinLength<1> & tags.MaxLength<255>;
        description?: (string & tags.MaxLength<50000>) | null;
        description_format?: DescriptionFormat;
        priority?: 'low' | 'medium' | 'high';
        assignee_id?: PositiveInt;
        due_at?: Instant;
        expected_updated_at?: Instant;
    }
    interface ITaskDeleted {
        id: Id;
    }
    interface ITask {
        id: Id;
        subject: string;
        description: string | null;
        status: TaskStatus;
        priority: string;
        assignee_id: Id;
        due_at: string;
        completed_at: string | null;
        related_activity_type: ActivityKind | null;
        related_activity_id: Id | null;
        related_activity_label: string | null;
        created_at: string;
        description_format: DescriptionFormat;
        parent_task_id: Id | null;
        subtask_total: number;
        subtask_done: number;
        comment_count: number;
        created_by_id: Id | null;
        updated_at: string;
        updated_by_id: Id | null;
    }
    interface ISubtaskSummary {
        id: Id;
        subject: string;
        assignee_id: Id;
        assignee_name?: string | null;
        status: TaskStatus;
        due_at: string;
    }
    interface IAttachmentItem {
        id: string;
        kind: AttachmentKind;
        title: string;
        mime: string | null;
        size_bytes: number | null;
        host: string | null;
        uploaded_by_id: Id;
        uploaded_by_name?: string | null;
        comment_id: Id | null;
        created_at: string;
    }
    interface ITaskAccess {
        can_read_comments: boolean;
        can_edit: boolean;
        can_comment: boolean;
        can_change_status: boolean;
        can_add_subtask: boolean;
    }
    interface ITaskDetail extends ITask {
        assignee_name?: string | null;
        created_by_name?: string | null;
        updated_by_name?: string | null;
        campaign_name?: string | null;
        parent: {
            id: Id;
            subject: string;
        } | null;
        subtasks: ISubtaskSummary[];
        attachments: IAttachmentItem[];
        access: ITaskAccess;
    }
    interface IAttachmentAccess {
        url: string;
        title: string;
        mime: string | null;
        kind: AttachmentKind;
    }
    interface ICommentWriteRequest {
        body_html: string & tags.MinLength<1> & tags.MaxLength<50000>;
    }
    interface ICommentCreateRequest extends ICommentWriteRequest {
        attachments?: Array<IAttachmentRequest>;
    }
    interface ILiveComment {
        id: Id;
        deleted: false;
        author_id: Id;
        author_name?: string | null;
        body_html: string;
        mentioned_staff_ids: number[];
        created_at: string;
        edited_at: string | null;
        attachments: IAttachmentItem[];
    }
    interface IDeletedComment {
        id: Id;
        deleted: true;
        created_at: string;
    }
    type IComment = ILiveComment | IDeletedComment;
    interface ICommentList {
        items: IComment[];
        truncated?: true;
    }
    interface ICommentWriteResult {
        comment: ILiveComment;
        mention_without_access: Array<{
            id: Id;
            name: string;
        }>;
    }
    interface ICommentDeleted {
        id: Id;
    }
    interface IAttachmentDeleted {
        id: string;
    }
    interface ITaskListResponse {
        items: ITask[];
        meta: IPageMeta;
    }
    interface IPageQuery {
        page?: PositiveInt;
        limit?: PositiveInt & tags.Maximum<100>;
    }
    interface IActivityLogEntry {
        id: Id;
        source: 'campaign' | 'journey';
        journey_id: Id | null;
        action: string;
        changed_at: string;
        changed_by_id: Id | null;
        details: Record<string, unknown> | null;
    }
    interface IActivityLogResponse {
        items: IActivityLogEntry[];
        meta: IPageMeta;
    }
    type LeadLogResult = 'new_lead' | 'returning_customer' | 'open_lead_duplicate' | 'error';
    interface ILeadLogQuery extends IPageQuery {
        result?: LeadLogResult;
    }
    interface ILeadLogEntry {
        id: string;
        source: 'webhook' | 'facebook';
        at: string;
        result: LeadLogResult;
        reason_code: string | null;
        code: string | null;
        lead_id: number | null;
        lead_name: string | null;
        lead_phone: string | null;
    }
    interface ILeadLogResponse {
        items: ILeadLogEntry[];
        meta: IPageMeta;
    }
    interface ILinkCreateRequest {
        url: string & tags.MinLength<1> & tags.MaxLength<2048>;
        label?: (string & tags.MaxLength<120>) | null;
        utm_source: string & tags.MinLength<1> & tags.MaxLength<120>;
        utm_medium: string & tags.MinLength<1> & tags.MaxLength<120>;
    }
    interface ILinkUpdateRequest {
        url?: string & tags.MinLength<1> & tags.MaxLength<2048>;
        label?: (string & tags.MaxLength<120>) | null;
        utm_source?: string & tags.MinLength<1> & tags.MaxLength<120>;
        utm_medium?: string & tags.MinLength<1> & tags.MaxLength<120>;
    }
    interface ILinkStats {
        clicks: number;
        leads: number | null;
        orders: number;
        revenue: number;
    }
    interface ILink {
        id: Id;
        marketing_campaign_id: Id;
        label: string | null;
        url: string;
        final_url: string;
        short_url: string | null;
        token: string;
        utm_source: string;
        utm_medium: string;
        utm_campaign: string;
        status: 'active' | 'disabled';
        outside_business_domains: boolean;
        created_at: string;
        updated_at: string;
        stats: ILinkStats;
    }
    interface ILinkList {
        items: ILink[];
    }
    interface ILinkSaved {
        ok: true;
        item: ILink;
    }
    interface IManualSpendRequest {
        stat_date: CalendarDay;
        spend: number & tags.Minimum<0>;
        currency: string & tags.Pattern<'^[A-Z]{3}$'>;
        campaign_name?: string & tags.MaxLength<255>;
    }
    interface IManualSpendResponse {
        ad_account_id: string;
        campaign_external_id: string;
        stat_date: string;
        currency: string;
        rows_written: number;
    }
}
export {};
