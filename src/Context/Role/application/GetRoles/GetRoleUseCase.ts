import { errAsync, okAsync } from "neverthrow";
import { RoleRepository } from "../../domain/repositories/RoleRepository";
import { GetRoles, GetRolesResponse } from "./GetRoleResponse";
import { Role } from "../../domain/entities/Role";

export class GetRolesUseCase {
    constructor (
        private readonly roleRepository: RoleRepository
    ){}

    execute(): GetRolesResponse {
        return this.roleRepository
            .getRoles()
            .andThen((data) => {
                if (!data) {
                    return errAsync(new Error("Error al traer la data"))
                }

                return okAsync(this.toGetRole(data))
            })
    }

    private toGetRole(roles: Role[]): GetRoles {
        return roles.map((role) => role.toPrimitives())
    }

}