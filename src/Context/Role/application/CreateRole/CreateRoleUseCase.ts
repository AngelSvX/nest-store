import { Role } from "../../domain/entities/Role";
import { RoleRepository } from "../../domain/repositories/RoleRepository";
import { CreateRoleRequest } from "./CreateRoleRequest";

export class CreateRoleUseCase {
    constructor (
        private readonly roleRepository: RoleRepository
    ) {}

    async execute(role: CreateRoleRequest){
        const roleCreated = Role.create(role)
        await this.roleRepository.createRole(roleCreated)
    }

}