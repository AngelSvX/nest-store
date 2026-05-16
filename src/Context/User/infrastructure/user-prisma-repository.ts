import { Injectable, Logger } from "@nestjs/common";
import { UserRepository } from "../domain/repositories/UserRepository";
import { PrismaService } from "src/Context/shared/infrastructure/persistance/prisma/prisma.service";
import { ResultAsync } from "neverthrow";
import { User } from "../domain/entities/User";
import { Prisma } from "src/Context/shared/infrastructure/persistance/prisma/generated/client";

export type PrismaUser = Prisma.usersGetPayload<{
    select: {
        id: true,
        email: true,
        first_name: true,
        last_name: true,
        is_active: true,
        password: true,
        created_at: true,
        updated_at: true
    }
}>

export type PrismaUserWithRoles = Prisma.usersGetPayload<{
    select: {
        id: true,
        email: true,
        first_name: true,
        last_name: true,
        is_active: true,
        password: true,
        created_at: true,
        updated_at: true
    },
    include: {
        user_roles: {
            select: {
                role_id: true
            }
        }
    }
}>

@Injectable()
export class PrismaUserRepository implements UserRepository {
    private readonly logger = new Logger(PrismaUserRepository.name)

    constructor (
        private readonly prismaUser: PrismaService
    ) { }

    findUserById(id: number): ResultAsync<User, Error> {
        return ResultAsync.fromThrowable(
            async () => {
                const found = await this.prismaUser.users.findUnique({
                    where: {
                        id : id
                    },
                    select: {
                        id: true,
                        email: true,
                        first_name: true,
                        last_name: true,
                        is_active: true,
                        password: true,
                        created_at: true,
                        updated_at: true
                    }
                })

                if (!found) {
                    throw new Error('Usuario no encontrado / No existente')
                }

                return this.toUser(found)
            },
            (err) => {
                this.logger.error(err)
                return new Error("Error al buscar usuario")
            }
        )();
    }

    getAllUsers(): ResultAsync<User[], Error> {
        return ResultAsync.fromThrowable(
            async () => {
                const found = await this.prismaUser.users.findMany({
                    select: {
                        id: true,
                        email: true,
                        first_name: true,
                        last_name: true,
                        is_active: true,
                        password: true,
                        created_at: true,
                        updated_at: true
                    }
                })

                if (!found) {
                    throw new Error('There are no users in database')
                }

                return found.map((user) => this.toUser(user))
            },
            (err) => {
                this.logger.error(err)
                return new Error("Error al buscar usuario")
            }
        )();
    }

    createUser(user: User): ResultAsync<void, Error> {
        return ResultAsync.fromThrowable(
            async () => {
                await this.prismaUser.users.create({
                    data: {
                        email: user.email,
                        password: user.password,
                        first_name: user.firstName,
                        last_name: user.lastName,
                        is_active: user.isActive,
                        user_roles: {
                            createMany: {
                                data: user.roles.map(roleId => ({role_id: roleId}))
                            }
                        }
                    },
                })
            },
            (err) => {
                this.logger.log(err)
                return new Error("Error al insertar al usuario")
            }
        )()
    }

    deleteUser(id: number): ResultAsync<void, Error>{
        return ResultAsync.fromThrowable(
            async () => {
                await this.prismaUser.users.delete({
                    where: {
                        id: id
                    }
                })
            },
            (err) => {
                this.logger.log(err)
                return new Error("Error al eliminar al usuario")
            }
        )()
    }

    private toUser(prismaUserData: PrismaUser): User {
        return User.fromPrimivites({
            id: prismaUserData.id,
            email: prismaUserData.email,
            firstName: prismaUserData.first_name || "",
            lastName: prismaUserData.last_name || "",
            isActive: prismaUserData.is_active || false,
            password: prismaUserData.password,
            createdAt: prismaUserData.created_at?.toDateString() || "",
            updatedAt: prismaUserData.updated_at?.toDateString() || "",
            roles: []
        })
    }

    private toUserWithRole(prismaUserData: PrismaUserWithRoles): User {

        const userRoles = prismaUserData.user_roles.map((role) => role.role_id)

        return User.fromPrimivites({
            id: prismaUserData.id,
            email: prismaUserData.email,
            firstName: prismaUserData.first_name || "",
            lastName: prismaUserData.last_name || "",
            isActive: prismaUserData.is_active || false,
            password: prismaUserData.password,
            createdAt: prismaUserData.created_at?.toDateString() || "",
            updatedAt: prismaUserData.updated_at?.toDateString() || "",
            roles: userRoles
        })
    }
}