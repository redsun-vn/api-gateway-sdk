import { tags } from 'typia';
export type TNewPassword = string & tags.Pattern<'^(?=.*[a-z])(?=.*[A-Z])(?=.*[0-9])(?=.*[!-/:-@[-`{-~]).{8,}$'>;
