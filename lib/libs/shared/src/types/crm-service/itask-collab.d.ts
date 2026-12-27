import { tags } from 'typia';
type PositiveInt = number & tags.Type<'uint32'> & tags.Minimum<1>;
type Instant = string & tags.MaxLength<40>;
export declare namespace ITaskCollab {
    type Id = number | string;
    type TaskStatus = 'open' | 'in_progress' | 'completed' | 'cancelled';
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
    interface ICommentWriteRequest {
        body_html: string & tags.MinLength<1> & tags.MaxLength<50000>;
    }
    interface ICommentCreateRequest extends ICommentWriteRequest {
        attachments?: Array<IAttachmentRequest>;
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
    interface IAttachmentAccess {
        url: string;
        title: string;
        mime: string | null;
        kind: AttachmentKind;
    }
    interface IAttachmentDeleted {
        id: string;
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
    type TaskSource = 'manual' | 'workflow_rule' | 'ai' | 'marketing';
    type RelatedToType = 'lead' | 'opportunity' | 'partner' | 'sale_order' | 'finance';
    interface ITaskRow {
        id: Id;
        subject: string;
        description: string | null;
        description_format: DescriptionFormat;
        status: TaskStatus;
        priority: string;
        source: TaskSource;
        assignee_id: Id;
        parent_task_id: Id | null;
        related_to_type: RelatedToType;
        related_to_id: Id;
        due_at: string;
        reminder_at: string | null;
        completed_at: string | null;
        subtask_total: number;
        subtask_done: number;
        comment_count: number;
        created_at: string;
        created_by_id: Id | null;
        updated_at: string;
        updated_by_id: Id | null;
    }
    interface ITaskAccess {
        can_edit: boolean;
        can_rename: boolean;
        can_read_comments: boolean;
        can_comment: boolean;
        can_change_status: boolean;
        can_add_subtask: boolean;
    }
    interface ITaskDetail extends ITaskRow {
        related_to_name: string | null;
        assignee_name?: string | null;
        created_by_name?: string | null;
        updated_by_name?: string | null;
        parent: {
            id: Id;
            subject: string;
        } | null;
        subtasks: ISubtaskSummary[];
        attachments: IAttachmentItem[];
        access: ITaskAccess;
    }
}
export {};
