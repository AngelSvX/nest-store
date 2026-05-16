import { BcryptEncryptService } from "./bcrypt-encrypt.service";

export const EncryptProvider = {
  provide: 'EncryptService',
  useClass: BcryptEncryptService,
};