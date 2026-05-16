import { ResultAsync } from "neverthrow"

export type GetRoles = ReadonlyArray<{
    id: number,
    name: string,
    description: string,
    createdAt: string
}>

export type GetRolesResponse = ResultAsync<GetRoles, Error>