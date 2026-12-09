import UserRepresentation from '@keycloak/keycloak-admin-client/lib/defs/userRepresentation';
import { tags } from 'typia';
export interface IClientSecret {
    domainName: string;
    clientId: string;
    clientSecret: string;
    createdAt: Date;
    updatedAt: Date;
}
export interface IUserCreate extends UserRepresentation {
    realm: string;
}
export interface ICustomerRegister {
    username: string;
    password: string;
    firstName?: string;
}
export interface ICustomerLogin {
    username: string;
    password: string;
}
export interface IValidationPattern {
    email: RegExp;
    phone: RegExp;
}
export interface ICustomerOTP {
    email: string & tags.Format<'email'>;
}
export interface ICustomerResetPassword {
    email: string & tags.Format<'email'>;
    otp: string & tags.MinLength<6> & tags.MaxLength<6>;
    password: string;
    confirmPassword: string;
}
export interface IUserFromToken {
    iss: string;
    exp: number;
    iat: number;
    typ: string;
    azp: string;
    session_state: string;
    sub: string;
    email?: string;
    name?: string;
    preferred_username?: string;
    given_name?: string;
    family_name?: string;
}
export interface ICustomerSendContact {
    subject?: string;
    name: string;
    email?: string & tags.Format<'email'>;
    phone?: string;
    content: string;
    /**
     * Một địa chỉ nhận thêm bản lead, ngoài mail của shop. Để `string` thường:
     * địa chỉ sai chỉ làm rơi bản gửi thêm, không làm hỏng cả request.
     */
    cc_email?: string;
    /**
     * `true`: không gửi lead về mail của shop, chỉ gửi tới `cc_email`. Địa chỉ đó
     * trống hoặc sai thì không ai nhận mail.
     */
    skip_shop_email?: boolean;
}
