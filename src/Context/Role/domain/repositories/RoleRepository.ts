import { ResultAsync } from "neverthrow";
import { Role } from "../entities/Role";

export interface RoleRepository {
    createRole(role: Role): ResultAsync<void, Error>
    getRoles(): ResultAsync<Role[], Error>
}

export const ROLE_REPOSITORY = Symbol('ROLE_REPOSITORY')