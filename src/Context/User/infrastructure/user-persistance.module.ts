import { Module } from "@nestjs/common";
import { USER_REPOSITORY } from "../domain/repositories/UserRepository";
import { PrismaUserRepository } from "./user-prisma-repository";
import { EncryptProviderModule } from "src/Context/shared/infrastructure/encrypt/encrypt-provider.module";

@Module({
  imports: [EncryptProviderModule],
  controllers: [],
  providers: [
    {
        provide: USER_REPOSITORY,
        useClass: PrismaUserRepository
    }
  ],
  exports: [USER_REPOSITORY],
})

export class UserPersistanceModule {}