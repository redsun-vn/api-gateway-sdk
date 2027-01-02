import { tags } from 'typia';
import { CrmTaskPriority, CrmTaskStatus } from '../../../enum/crm-service/task';
import { ICrmTask } from '../../crm-service/itask';
import { ITaskCollab } from '../../crm-service/itask-collab';
export declare namespace IFinanceTask {
    export type ObjectKind = 'posting_queue_item' | 'source_document' | 'bank_statement_line' | 'period_close_step' | 'debt';
    type StaffId = number & tags.Type<'uint32'> & tags.Minimum<1>;
    type RecordId = string & tags.Pattern<'^[1-9][0-9]{0,17}$'>;
    export interface IRecord {
        object_kind: ObjectKind;
        object_id: string;
        object_type: string | null;
        object_label: string | null;
        legal_entity_id: string;
        branch_id: string | null;
        statement_id?: string | null;
    }
    export interface IRow extends ICrmTask.ICrmTaskResponse {
        record: IRecord | null;
    }
    export interface IAccess extends ITaskCollab.ITaskAccess {
        can_assign: boolean;
        can_delete: boolean;
    }
    export interface IDetail extends ITaskCollab.ITaskDetail {
        record: IRecord;
        access: IAccess;
    }
    export interface IQuery {
        legal_entity_id?: string;
        object_kind?: ObjectKind;
        assignee_id?: number;
        statuses?: string;
        priority?: CrmTaskPriority;
        due_from?: string & tags.Format<'date-time'>;
        due_to?: string & tags.Format<'date-time'>;
        limit?: number & tags.Type<'int32'> & tags.Minimum<1> & tags.Maximum<500>;
    }
    export interface IStaffCount {
        assignee_id: string;
        open: number;
        overdue: number;
    }
    export interface IRecordsQuery {
        object_kind: ObjectKind;
        object_ids: string;
    }
    export interface IRecordQuery {
        object_kind: ObjectKind;
        object_id: RecordId;
    }
    export interface IAssignees {
        object_label: string;
        staff_ids: string[];
    }
    export interface ICreate {
        object_kind: ObjectKind;
        object_id: RecordId;
        assignee_id: StaffId;
        subject: string & tags.MinLength<1> & tags.MaxLength<255>;
        description?: string;
        description_format?: ITaskCollab.DescriptionFormat;
        priority?: CrmTaskPriority;
        due_at: string & tags.Format<'date-time'>;
        reminder_at?: string & tags.Format<'date-time'>;
        subtasks?: Array<ITaskCollab.ISubtaskRequest> & tags.MaxItems<20>;
        attachments?: Array<ITaskCollab.IAttachmentRequest>;
    }
    export interface IUpdate {
        assignee_id?: StaffId;
        subject?: string & tags.MinLength<1> & tags.MaxLength<255>;
        description?: string;
        description_format?: ITaskCollab.DescriptionFormat;
        priority?: CrmTaskPriority;
        status?: CrmTaskStatus;
        due_at?: string & tags.Format<'date-time'>;
        reminder_at?: (string & tags.Format<'date-time'>) | null;
        expected_updated_at?: string & tags.MaxLength<40>;
        cancel_open_subtasks?: boolean;
    }
    export interface IComplete {
        completion_notes?: string;
    }
    export {};
}
