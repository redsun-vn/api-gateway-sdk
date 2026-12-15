import { tags } from 'typia';
import { IDmsCommon } from './idms-common';
export declare namespace IMeeting {
    type Id = IDmsCommon.Id;
    type Timestamp = string & tags.Format<'date-time'>;
    type CalendarDate = IDmsCommon.CalendarDate;
    type Visibility = 'private' | 'public';
    type Frequency = 'daily' | 'weekly' | 'monthly';
    type Weekday = 'MO' | 'TU' | 'WE' | 'TH' | 'FR' | 'SA' | 'SU';
    type Scope = 'series' | 'occurrence' | 'following';
    type RsvpAnswer = 'accepted' | 'declined' | 'tentative';
    type Rsvp = 'pending' | RsvpAnswer;
    type View = 'full' | 'summary' | 'restricted';
    interface IRoom {
        id: string;
        name: string;
        location: string | null;
        active: boolean;
        created_at: string;
        updated_at: string;
    }
    interface IRoomListQuery {
        include_inactive?: boolean;
    }
    interface ICreateRoom {
        name: string & tags.MinLength<1> & tags.MaxLength<120>;
        location?: (string & tags.MaxLength<255>) | null;
    }
    interface IUpdateRoom {
        name?: string & tags.MinLength<1> & tags.MaxLength<120>;
        location?: (string & tags.MaxLength<255>) | null;
        active?: boolean;
    }
    interface IAvailableQuery {
        start_at: Timestamp;
        end_at: Timestamp;
    }
    interface IRecurrence {
        freq: Frequency;
        interval: number & tags.Type<'int32'> & tags.Minimum<1> & tags.Maximum<99>;
        by_weekday?: Weekday[] & tags.MaxItems<7>;
        until?: CalendarDate;
        count?: number & tags.Type<'int32'> & tags.Minimum<1> & tags.Maximum<200>;
    }
    interface IGuest {
        email: string & tags.Format<'email'> & tags.MaxLength<254>;
        name?: (string & tags.MaxLength<255>) | null;
    }
    interface IMeetingFields {
        title?: string & tags.MinLength<1> & tags.MaxLength<255>;
        agenda?: (string & tags.MaxLength<10000>) | null;
        room_id?: Id | null;
        online_url?: (string & tags.MaxLength<2000>) | null;
        visibility?: Visibility;
        start_at?: Timestamp;
        duration_minutes?: number & tags.Type<'int32'> & tags.Minimum<5> & tags.Maximum<1440>;
        recurrence?: IRecurrence | null;
        attendee_staff_ids?: Id[] & tags.MaxItems<100>;
        guests?: IGuest[] & tags.MaxItems<50>;
        reminder_minutes?: number & tags.Type<'int32'> & tags.Minimum<0> & tags.Maximum<1440>;
        reminder_email?: boolean;
    }
    interface ICreateMeeting extends IMeetingFields {
        title: string & tags.MinLength<1> & tags.MaxLength<255>;
        start_at: Timestamp;
        duration_minutes: number & tags.Type<'int32'> & tags.Minimum<5> & tags.Maximum<1440>;
    }
    interface IUpdateMeeting extends IMeetingFields {
        scope?: Scope;
        occurrence_id?: Id;
    }
    interface ICancelMeeting {
        scope?: Scope;
        occurrence_id?: Id;
    }
    interface IRsvpBody {
        response: RsvpAnswer;
    }
    interface IConflictsBody {
        room_id: Id;
        start_at: Timestamp;
        duration_minutes: number & tags.Type<'int32'> & tags.Minimum<5> & tags.Maximum<1440>;
        recurrence?: IRecurrence | null;
        exclude_meeting_id?: Id;
        exclude_occurrence_id?: Id;
    }
    interface IConflict {
        start_at: string;
        end_at: string;
    }
    interface IConflicts {
        conflicts: IConflict[];
    }
    interface IOccurrence {
        id: string;
        start_at: string;
        end_at: string;
        room_id: string | null;
        status: 'scheduled' | 'cancelled';
        overridden: boolean;
    }
    interface IAttendee {
        staff_id: string;
        rsvp: Rsvp;
        required: boolean;
    }
    interface IGuestView {
        email: string;
        name: string | null;
    }
    interface IDetail {
        id: string;
        view: View;
        title: string | null;
        organizer_staff_id: string;
        room_id: string | null;
        visibility: Visibility;
        start_at: string;
        duration_minutes: number;
        recurrence: IRecurrence | null;
        status: 'scheduled' | 'cancelled';
        occurrences: IOccurrence[];
        agenda?: string | null;
        online_url?: string | null;
        ics_sequence?: number;
        reminder_minutes?: number;
        reminder_email?: boolean;
        my_rsvp?: Rsvp | null;
        attendees?: IAttendee[];
        guests?: IGuestView[];
    }
    interface ICalendarMineQuery {
        from: Timestamp;
        to: Timestamp;
    }
    interface IMyCalendarItem {
        occurrence_id: string;
        meeting_id: string;
        title: string;
        start_at: string;
        end_at: string;
        room_id: string | null;
        online_url: string | null;
        visibility: Visibility;
        organizer_staff_id: string;
        recurring: boolean;
        overridden: boolean;
        my_rsvp: Rsvp;
    }
    interface IRoomsDayQuery {
        date: CalendarDate;
    }
    interface IRoomBooking {
        room_id: string;
        start_at: string;
        end_at: string;
        busy: boolean;
        occurrence_id: string | null;
        meeting_id: string | null;
        title: string | null;
        organizer_staff_id: string | null;
        visibility: Visibility | null;
    }
    interface IRoomsDay {
        rooms: IRoom[];
        bookings: IRoomBooking[];
    }
    interface ISaveMinutes {
        content_html?: string & tags.MaxLength<400000>;
        decisions?: string & tags.MaxLength<20000>;
        present_staff_ids?: Id[] & tags.MaxItems<100>;
        document_ids?: Id[] & tags.MaxItems<20>;
        secretary_staff_id?: Id | null;
        version?: number & tags.Type<'int32'> & tags.Minimum<1>;
    }
    interface IPublishMinutes {
        version: number & tags.Type<'int32'> & tags.Minimum<1>;
    }
    interface IMinutesDocument {
        id: string;
        title: string;
    }
    type ActionItemStatus = 'open' | 'done';
    interface IActionItem {
        id: string;
        title: string;
        assignee_staff_id: string;
        due_date: string | null;
        status: ActionItemStatus;
        done_at: string | null;
        created_by: string;
        created_at: string;
    }
    interface IMinutes {
        id: string;
        meeting_id: string;
        meeting_title: string;
        occurrence_id: string | null;
        original_start: string;
        status: 'draft' | 'published';
        content_html: string;
        decisions: string;
        present_staff_ids: string[];
        secretary_staff_id: string | null;
        documents: IMinutesDocument[];
        hidden_document_count: number;
        action_items: IActionItem[];
        version: number;
        published_at: string | null;
        updated_at: string;
        updated_by: string;
    }
    interface IMinutesResult {
        can_edit: boolean;
        minutes: IMinutes | null;
    }
    interface ICreateActionItem {
        minutes_id: Id;
        title: string & tags.MinLength<1> & tags.MaxLength<500>;
        assignee_staff_id: Id;
        due_date?: CalendarDate | null;
    }
    interface IUpdateActionItem {
        title?: string & tags.MinLength<1> & tags.MaxLength<500>;
        assignee_staff_id?: Id;
        due_date?: CalendarDate | null;
        status?: ActionItemStatus;
    }
    interface IMyActionItemsQuery {
        filter?: 'open' | 'done' | 'overdue' | 'all';
        page?: number & tags.Type<'int32'> & tags.Minimum<1> & tags.Maximum<10000>;
        page_size?: number & tags.Type<'int32'> & tags.Minimum<1> & tags.Maximum<100>;
    }
    interface IMyActionItem extends IActionItem {
        meeting_id: string;
        meeting_title: string;
        minutes_id: string;
        original_start: string;
        overdue: boolean;
    }
    interface IMyActionItems {
        items: IMyActionItem[];
        total: number;
    }
    interface IDeleted {
        id: string;
    }
}
