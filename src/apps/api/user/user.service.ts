import { Injectable, InternalServerErrorException } from "@nestjs/common";
import { ResultAsync } from "neverthrow";
import { GetUserByIdUseCase } from "src/Context/User/application/GetUserById/GetUserByIdUseCase";
import { IUserData } from "./interfaces/user-data.interface";
import { CreateUserUseCase } from "src/Context/User/application/CreateUser/CreateUserUseCase";
import { IUserDataRequest } from "./interfaces/create-user.interface";
import { GetAllUsersUseCase } from "src/Context/User/application/GetAllUsers/GetAllUsersUseCase";
import { DeleteUserUseCase } from "src/Context/User/application/DeleteUser/DeleteUserUseCase";

@Injectable()
export class UserService {
    constructor(
        private readonly getUserByIdUseCase: GetUserByIdUseCase,
        private readonly getAllUsersUseCase: GetAllUsersUseCase,
        private readonly createUserUseCase: CreateUserUseCase,
        private readonly deleteUserUseCase: DeleteUserUseCase
    ) {}
    
    getUserById(id: number): ResultAsync<IUserData, InternalServerErrorException> {
        return this.getUserByIdUseCase
            .execute({id})
            .map((data) => data)
            .mapErr((err) => {
                if (err instanceof Error){
                    return new InternalServerErrorException()
                }

                return err;
            })
    }

    getAllUsers(): ResultAsync<ReadonlyArray<IUserData>, InternalServerErrorException> {
        return this.getAllUsersUseCase
            .execute()
            .map((data) => data)
            .mapErr((err) => {
                if( err instanceof Error) {
                    return new InternalServerErrorException();
                }

                return err;
            })

    }
    
    createUser(user: IUserDataRequest) {
        return this.createUserUseCase
        .execute(user)
    }
    
    deleteUser(id: number) {
        return this.deleteUserUseCase
        .execute({id})
    }

}