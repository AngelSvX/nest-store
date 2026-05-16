import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { ResultAsync } from "neverthrow";
import { CreateRoleUseCase } from "src/Context/Role/application/CreateRole/CreateRoleUseCase";
import { GetRolesUseCase } from "src/Context/Role/application/GetRoles/GetRoleUseCase";
import { IRoleData } from "./interfaces/role-data.interface";
import { IRoleDataRequest } from "./interfaces/create-role.interface";

@Injectable()
export class RoleService {
    constructor (
        private readonly createRoleUseCase: CreateRoleUseCase,
        private readonly getRolesUseCase: GetRolesUseCase
    ){}

    createRole(role: IRoleDataRequest) {
        return this.createRoleUseCase
            .execute(role)
    }

    getRoles(): ResultAsync<ReadonlyArray<IRoleData>, InternalServerErrorException> {
        return this.getRolesUseCase
            .execute()
            .map((data) => data)
            .mapErr((err) => {
                if( err instanceof Error) {
                    return new InternalServerErrorException();
                }

                return err;
            })
    } 

}