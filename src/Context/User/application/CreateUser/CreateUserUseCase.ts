import type { EncryptService } from "src/Context/shared/domain/services/EncryptService";
import { User } from "../../domain/entities/User";
import type { UserRepository } from "../../domain/repositories/UserRepository";
import { CreateUserRequest } from "./CreateUserRequest";import { Inject } from "@nestjs/common";
;

export class CreateUserUseCase {
    constructor (
        private readonly userRepository: UserRepository,
        @Inject('EncryptService')
        private readonly  encryptService: EncryptService
    ) {}

    async execute(user: CreateUserRequest) {
        const encryptedPassword = await this.encryptService.create(user.password)

        const userCreated = User.create({
            email: user.email,
            firstName: user.firstName,
            lastName: user.lastName,
            isActive: user.isActive,
            password: encryptedPassword,
            roles: user.roles
        })
        
        await this.userRepository.createUser(userCreated)
    }
}