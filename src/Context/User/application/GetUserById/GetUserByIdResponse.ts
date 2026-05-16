import { ResultAsync } from "neverthrow";

export type GetUserById = Readonly<{
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}>

export type GetUserByIdResponse = ResultAsync<GetUserById, Error>