import { tags } from 'typia';
import { TNewPassword } from './password.type';
export declare namespace IIdentity {
    interface ICreateUser {
        username: string & tags.MinLength<5>;
        password: TNewPassword;
    }
    interface IResetPassword {
        id: string;
        password: string;
    }
    interface IUpdateUsername {
        username: string;
        id: string;
    }
    interface ILockOrUnlockUser {
        isLock: boolean;
        id: string;
    }
}
