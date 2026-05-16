import { ResultAsync } from "neverthrow";
import { User } from "../entities/User";

export interface UserRepository {
    findUserById(id: number): ResultAsync<User, Error>
    createUser(user: User): ResultAsync<void, Error>
    getAllUsers(): ResultAsync<User[], Error>
    deleteUser(id: number): ResultAsync<void, Error>
}

export const USER_REPOSITORY = Symbol('USER_REPOSITORY')