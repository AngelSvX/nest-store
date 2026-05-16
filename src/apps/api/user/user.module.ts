import { Module } from "@nestjs/common";
import { UserController } from "./user.controller";
import { UserPersistanceModule } from "src/Context/User/infrastructure/user-persistance.module";
import { GetUserByIdUseCase } from "src/Context/User/application/GetUserById/GetUserByIdUseCase";
import { USER_REPOSITORY, UserRepository } from "src/Context/User/domain/repositories/UserRepository";
import { UserService } from "./user.service";
import { CreateUserUseCase } from "src/Context/User/application/CreateUser/CreateUserUseCase";
import { GetAllUsersUseCase } from "src/Context/User/application/GetAllUsers/GetAllUsersUseCase";
import { DeleteUserUseCase } from "src/Context/User/application/DeleteUser/DeleteUserUseCase";
import { EncryptProviderModule } from "src/Context/shared/infrastructure/encrypt/encrypt-provider.module";
import { EncryptService } from "src/Context/shared/domain/services/EncryptService";

@Module({
  imports: [
    UserPersistanceModule,
    EncryptProviderModule
  ],
  controllers: [UserController],
  providers: [
    {
      provide: GetUserByIdUseCase,
      useFactory: (
        userRepository: UserRepository
      ) => {
        return new GetUserByIdUseCase(userRepository)
      },
      inject: [USER_REPOSITORY]
    },
    {
      provide: CreateUserUseCase,
      useFactory: (
        userRepository: UserRepository,
        encryptService: EncryptService
      ) => {
        return new CreateUserUseCase(userRepository, encryptService)
      },
      inject: [USER_REPOSITORY, 'EncryptService']
    },
    {
      provide: GetAllUsersUseCase,
      useFactory: (
        userRepository: UserRepository
      ) => {
        return new GetAllUsersUseCase(userRepository)
      },
      inject: [USER_REPOSITORY]
    },
    {
      provide: DeleteUserUseCase,
      useFactory: (
        userRepository: UserRepository
      ) => {
        return new DeleteUserUseCase(userRepository)
      },
      inject: [USER_REPOSITORY]
    },
    UserService
  ],
  exports: [],
})

export class UserModule {}