export enum UserRole {
    ADMIN = "admin", 
    USER = "user"
}

export interface IUser {
    _id: string;
    name: string;
    email: string;
    password:string;
    role: UserRole;
    // isEmailVerified: boolean;
    // otp?: string;
    // optExpiry?: Date;
}