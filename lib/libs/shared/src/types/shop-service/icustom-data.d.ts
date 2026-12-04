import { tags } from 'typia';
export declare namespace ICustomFieldDefinition {
    type FieldType = 'text' | 'textarea' | 'int' | 'decimal' | 'date' | 'datetime' | 'bool' | 'enum' | 'multiselect' | 'url' | 'reference';
    type RefTo = 'partner';
    type Id = string & tags.Pattern<'^[1-9][0-9]{0,18}$'>;
    type Key = string & tags.Pattern<'^[a-z][a-z0-9_.]{1,63}$'>;
    interface IChoice {
        value: string;
        label?: string;
    }
    interface IOptions {
        choices?: Array<string | IChoice>;
    }
    interface IValidationRules {
        min?: number;
        max?: number;
    }
    interface IDefinition {
        id: string;
        entity_type: string;
        scope_id: string | null;
        key: string;
        label: string;
        type: FieldType;
        ref_to: RefTo | null;
        options: IOptions | null;
        validation: IValidationRules | null;
        required: boolean;
        filterable: boolean;
        sort_order: number;
        active: boolean;
        updated_at: string;
    }
    interface IListQuery {
        entity_type?: Key;
        scope_id?: Id;
        include_inactive?: boolean;
    }
    interface ICreate {
        entity_type: Key;
        scope_id?: Id | null;
        key: Key;
        label: string & tags.MinLength<1> & tags.MaxLength<255>;
        type: FieldType;
        ref_to?: RefTo | null;
        options?: IOptions | null;
        validation?: IValidationRules | null;
        required?: boolean;
        filterable?: boolean;
        sort_order?: number & tags.Type<'uint32'> & tags.Maximum<100000>;
    }
    interface IUpdate {
        expected_updated_at: string & tags.Format<'date-time'>;
        label?: string & tags.MinLength<1> & tags.MaxLength<255>;
        options?: IOptions | null;
        validation?: IValidationRules | null;
        required?: boolean;
        filterable?: boolean;
        sort_order?: number & tags.Type<'uint32'> & tags.Maximum<100000>;
        active?: boolean;
    }
    interface IDeleteQuery {
        expected_updated_at: string & tags.Format<'date-time'>;
    }
}
export declare namespace ICodeSequence {
    type ResetPeriod = 'never' | 'yearly' | 'monthly';
    type Id = string & tags.Pattern<'^[1-9][0-9]{0,18}$'>;
    type Key = string & tags.Pattern<'^[a-z][a-z0-9_.]{1,63}$'>;
    interface IContext {
        type?: string & tags.MaxLength<64>;
        dept?: string & tags.MaxLength<64>;
    }
    interface ISequence {
        id: string;
        key: string;
        scope_id: string | null;
        pattern: string;
        reset_period: ResetPeriod;
        active: boolean;
        updated_at: string;
    }
    interface IListQuery {
        key?: Key;
        include_inactive?: boolean;
    }
    interface ICreate {
        key: Key;
        scope_id?: Id | null;
        pattern: string & tags.MinLength<1> & tags.MaxLength<100>;
        reset_period?: ResetPeriod;
    }
    interface IUpdate {
        expected_updated_at: string & tags.Format<'date-time'>;
        pattern?: string & tags.MinLength<1> & tags.MaxLength<100>;
        reset_period?: ResetPeriod;
        active?: boolean;
    }
    interface IDeleteQuery {
        expected_updated_at: string & tags.Format<'date-time'>;
    }
    interface IPreviewQuery {
        pattern: string & tags.MinLength<1> & tags.MaxLength<100>;
        reset_period?: ResetPeriod;
        sequence_id?: Id;
        type?: string & tags.MaxLength<64>;
        dept?: string & tags.MaxLength<64>;
    }
    interface IPreviewOfQuery {
        pattern?: string & tags.MinLength<1> & tags.MaxLength<100>;
        reset_period?: ResetPeriod;
        type?: string & tags.MaxLength<64>;
        dept?: string & tags.MaxLength<64>;
    }
    interface IPreview {
        code: string;
        value: number;
        period_key: string;
    }
}
