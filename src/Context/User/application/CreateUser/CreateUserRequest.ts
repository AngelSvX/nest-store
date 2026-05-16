export type CreateUserRequest = {
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    roles: number[]
}