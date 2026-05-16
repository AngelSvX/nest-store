import { ResultAsync } from "neverthrow";

export type GetUsers = ReadonlyArray<{
    id: number;
    email: string;
    password: string;
    firstName: string;
    lastName: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}>

export type GetUsersResponse = ResultAsync<GetUsers, Error>