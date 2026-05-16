import { errAsync, okAsync } from "neverthrow";
import { UserRepository } from "../../domain/repositories/UserRepository";
import { DeleteUserRequest } from "./DeleteUserRequest";

export class DeleteUserUseCase {
    constructor (
        private readonly userRepository: UserRepository
    ) {}

    execute(request: DeleteUserRequest) {
        const { id } = request

        return this.userRepository.deleteUser(id)
        
    }

}