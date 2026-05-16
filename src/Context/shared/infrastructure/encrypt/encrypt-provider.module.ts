import { Module } from "@nestjs/common";
import { EncryptProvider } from "./encrypt-provider";

@Module({
  providers: [EncryptProvider],
  exports: [EncryptProvider],
})

export class EncryptProviderModule {}