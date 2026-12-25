import { tags } from 'typia';
import { TNewPassword } from './password.type';
export declare namespace IAuth {
    interface ILogin {
        shopId?: string;
        username: string & tags.MinLength<3> & tags.MaxLength<50>;
        password: string;
        deviceId: string;
        deviceInfo: string;
        ip?: string;
    }
    interface IValidPassword {
        shopId: string;
        username: string & tags.MinLength<3> & tags.MaxLength<50>;
        password: string;
    }
    interface ICreateUser {
        username: string & tags.MinLength<3> & tags.MaxLength<50>;
        password: string & tags.MinLength<6>;
        deviceId: string;
        deviceInfo: string;
        branch_id: number & tags.Type<'uint64'>;
    }
    interface ILoginResponse {
        accessToken: string;
        refreshToken: string;
        expiresIn: number & tags.Type<'uint64'>;
        refreshExpiresIn: number & tags.Type<'uint64'>;
        tokenType: string;
        scope: string;
        sessionState: string;
        notBeforePolicy: number;
        idToken?: string;
        user?: unknown;
        role?: unknown;
        permissions?: string[];
    }
    interface IRefreshToken {
        refresh_token: string;
    }
    interface IOTPSMS {
        phone: string;
    }
    interface IOTPEmail {
        email: string & tags.Format<'email'>;
    }
    interface IResetPassword {
        user_id: string & tags.Format<'uuid'>;
        type: 'phone' | 'email';
        payload: string;
        otp: string;
        password: TNewPassword;
        confirmPassword: string;
    }
    interface IOTPResponse {
        user_id: string & tags.Format<'uuid'>;
        otp?: string;
    }
    interface IPhoneStatusResponse {
        exists: boolean;
    }
    interface IRegisterTemporaryResponse {
        verification_id: string & tags.Format<'uuid'>;
        otp?: string;
    }
    interface IRegisterTemporaryRequest {
        verification_id: string & tags.Format<'uuid'>;
        otp: string;
        password: TNewPassword;
        confirm_password: string & tags.MinLength<6>;
        phone: string;
        first_name?: null | string;
    }
    interface ICompleteRegistrationV2Response {
        user_id: string;
        phone: string;
    }
    interface IRegisterTemporaryEmailRequest {
        verification_id: string & tags.Format<'uuid'>;
        otp: string;
        password: TNewPassword;
        confirm_password: string & tags.MinLength<6>;
        email: string & tags.Format<'email'>;
        first_name?: null | string;
    }
    interface ICompleteRegistrationEmailV2Response {
        user_id: string;
        email: string;
    }
    interface IResetPasswordEmailRequest {
        verification_id: string & tags.Format<'uuid'>;
        otp: string;
        email: string & tags.Format<'email'>;
        password: TNewPassword;
        confirm_password: string & tags.MinLength<6>;
    }
    interface IResetPasswordFromAdmin {
        user_id: string & tags.Format<'uuid'>;
        password: TNewPassword;
        confirmPassword: string;
    }
}
