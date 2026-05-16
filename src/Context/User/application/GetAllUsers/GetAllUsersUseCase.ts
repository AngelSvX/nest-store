import { errAsync, okAsync } from "neverthrow";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { GetUsers, GetUsersResponse } from "./GetAllUsersResponse";
import { User } from "../../domain/entities/User";

export class GetAllUsersUseCase {
    constructor(
        private readonly userRepository: UserRepository
    ) {}

    execute(): GetUsersResponse {
        return this.userRepository
            .getAllUsers()
            .andThen((data) => {
                if(!data) {
                    return errAsync(new Error('Error al traer la data'))
                }

                return okAsync(this.toGetUser(data))
            })
    }

    private toGetUser(users: User[]): GetUsers {
        return users.map((user) => user.toPrimitives())
    }

}