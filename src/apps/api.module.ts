import { Module } from "@nestjs/common";
import { PrismaModule } from "src/Context/shared/infrastructure/persistance/prisma/prisma.module";
import { TestController } from "./api.controller";
import { UserModule } from "./api/user/user.module";
import { RoleModule } from "./api/role/role.module";

@Module({
  imports: [PrismaModule, UserModule, RoleModule],
  controllers: [TestController],
})

export class ApiModule { }