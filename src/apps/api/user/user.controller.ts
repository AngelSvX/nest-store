import { Body, ClassSerializerInterceptor, Controller, Delete, Get, Logger, Param, ParseIntPipe, Post, UseInterceptors } from "@nestjs/common";
import { UserService } from "./user.service";
import { type IUserDataRequest } from "./interfaces/create-user.interface";
import { IUserData } from "./interfaces/user-data.interface";
import { UserResponseDto } from "./dto/user-response.dto";

@UseInterceptors(ClassSerializerInterceptor)
@Controller('/user')
export class UserController {
    private readonly logger = new Logger(UserController.name)
    constructor(
        private readonly userService: UserService
    ) {}

    @Get('all')
    async getAllUsers(): Promise<IUserData[]> {
        const result = await this.userService.getAllUsers()

        if (result.isErr()) {
            throw result.error;
        }

        return result.value.map((data) => new UserResponseDto(data))
    }

    @Get(':id')
    async getUser(@Param('id', ParseIntPipe) id: number): Promise<IUserData> {
        const result = await this.userService.getUserById(id)

        if (result.isErr()){
            throw result.error;
        }

        return new UserResponseDto(result.value)
    }

    @Post('create')
    async createUser(@Body() userData: IUserDataRequest){
        await this.userService.createUser(userData)
    }

    @Delete(':id')
    async deleteUser(@Param('id', ParseIntPipe) id: number){
        await this.userService.deleteUser(id)
    }

}