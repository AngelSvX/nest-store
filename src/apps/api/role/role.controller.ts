import { Body, ClassSerializerInterceptor, Controller, Get, Logger, Post, UseInterceptors } from "@nestjs/common";
import { RoleService } from "./role.service";
import { IRoleData } from "./interfaces/role-data.interface";
import { RoleResponseDto } from "./dto/role-response.dto";
import { type IRoleDataRequest } from "./interfaces/create-role.interface";

@UseInterceptors(ClassSerializerInterceptor)
@Controller('/role')
export class RoleController {
    private readonly logger = new Logger(RoleController.name)
    constructor (
        private readonly roleService: RoleService
    ) {}

    @Get('all')
    async getAllRoles(): Promise<IRoleData[]> {
        const result = await this.roleService.getRoles()

        if (result.isErr()){
            throw result.error
        }

        return result.value.map((data) => new RoleResponseDto(data))

    }

    @Post('create')
    async createUser(@Body() roleData: IRoleDataRequest){
        await this.roleService.createRole(roleData)
    }

}