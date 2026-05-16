import { Module } from "@nestjs/common";
import { RolePersistanceModule } from "src/Context/Role/infrastructure/role-persistance.module";
import { RoleController } from "./role.controller";
import { GetRolesUseCase } from "src/Context/Role/application/GetRoles/GetRoleUseCase";
import { ROLE_REPOSITORY, RoleRepository } from "src/Context/Role/domain/repositories/RoleRepository";
import { CreateRoleUseCase } from "src/Context/Role/application/CreateRole/CreateRoleUseCase";
import { RoleService } from "./role.service";

@Module({
  imports: [
    RolePersistanceModule
  ],
  controllers: [RoleController],
  providers: [
    {
      provide: GetRolesUseCase,
      useFactory: (
        roleRepository: RoleRepository
      ) => {
        return new GetRolesUseCase(roleRepository)
      },
      inject: [ROLE_REPOSITORY]
    },
    {
      provide: CreateRoleUseCase,
      useFactory: (
        roleRepository: RoleRepository
      ) => {
        return new CreateRoleUseCase(roleRepository)
      },
      inject: [ROLE_REPOSITORY]
    },
    RoleService
  ],
  exports: [],
})

export class RoleModule {}