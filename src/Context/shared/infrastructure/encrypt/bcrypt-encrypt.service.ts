import { EncryptPayload, EncryptService } from "../../domain/services/EncryptService";
import bcrypt from 'bcrypt'

export class BcryptEncryptService implements EncryptService {
    constructor () {}

    async compare(payload: EncryptPayload): Promise<boolean> {
        return await bcrypt.compare(payload.password, payload.passwordCompare)
    }

    async create(password: string): Promise<string> {
        const passwordHashed = await bcrypt.hash(password, 10)
        return passwordHashed
    }

}