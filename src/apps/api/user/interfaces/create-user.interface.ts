export interface IUserDataRequest {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    roles: number[]
}