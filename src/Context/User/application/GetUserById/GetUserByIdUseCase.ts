import { errAsync, okAsync } from "neverthrow";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { GetUserByIdRequest } from "./GetUserByIdRequest";
import { GetUserById, GetUserByIdResponse } from "./GetUserByIdResponse";
import { User } from "../../domain/entities/User";

export class GetUserByIdUseCase {
    constructor (
        private readonly userRepository: UserRepository
    ) {}

    execute(request: GetUserByIdRequest): GetUserByIdResponse {
        return this.userRepository
            .findUserById(request.id)
            .andThen((data) => {
                if(!data) {
                    return errAsync(new Error('Error al traer la data'))
                }

                return okAsync(data).map((v) => this.toGetUser(v))
            })
    }

    private toGetUser(user: User): GetUserById {
        return user.toPrimitives()
    }

}