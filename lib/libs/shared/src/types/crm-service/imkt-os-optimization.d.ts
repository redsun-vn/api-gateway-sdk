import { tags } from 'typia';
export declare namespace IMktOsOptimization {
    type Kind = 'send_window' | 'channel';
    type Status = 'new' | 'applied' | 'dismissed' | 'expired';
    type SendWindowBand = 'morning' | 'noon' | 'afternoon' | 'evening';
    type Metric = 'result' | 'click';
    interface ISide {
        people: number;
        hits: number;
        rate: number;
    }
    interface IEvidence {
        metric: Metric;
        stratum: string;
        candidate: ISide;
        rest: ISide;
        diff: number;
        ci_low: number;
        ci_high: number;
        correlation_only: true;
        window?: {
            band: SendWindowBand;
            start_hour: number;
            end_hour: number;
        };
        from_channel?: string | null;
        to_channel?: string;
    }
    interface ISuggestion {
        id: number;
        campaign_id: number;
        run_id: number;
        journey_name: string | null;
        kind: Kind;
        step_no: number;
        proposal: string;
        evidence: IEvidence;
        status: Status;
        expires_at: string;
        created_at: string;
    }
    interface IListQuery {
        campaign_id?: number & tags.Type<'uint32'> & tags.Minimum<1>;
        limit?: number & tags.Type<'uint32'> & tags.Minimum<1>;
    }
    interface IList {
        items: ISuggestion[];
    }
    interface IDecided {
        ok: true;
        item: ISuggestion;
    }
    interface IEditDraft {
        ok: true;
        suggestion_id: number;
        run_id: number;
        artifact_id: number;
        expected_version: number;
        step_no: number;
        from_channel: string | null;
        to_channel: string;
        content: {
            steps: Array<{
                day: number;
                purpose: string;
                channel: string;
            }>;
        };
    }
}
