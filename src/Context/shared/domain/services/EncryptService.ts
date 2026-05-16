export interface EncryptPayload {
    password: string;
    passwordCompare: string;
}

export interface EncryptService {
    create(password: string): Promise<string>;
    compare(payload: EncryptPayload): Promise<boolean>
}