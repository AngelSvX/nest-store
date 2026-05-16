export interface AuthPayload {
    id: number;
    email: string;
    roles: number[]
}

export interface AuthService {
    generate(authPayload: AuthPayload): Promise<{token: string, refreshToken: string}>;
    validate(token: string): Promise<AuthPayload | null>
}