import { Injectable, Logger } from "@nestjs/common";
import { RoleRepository } from "../domain/repositories/RoleRepository";
import { PrismaService } from "src/Context/shared/infrastructure/persistance/prisma/prisma.service";
import { ResultAsync } from "neverthrow";
import { Role } from "../domain/entities/Role";
import { Prisma } from "src/Context/shared/infrastructure/persistance/prisma/generated/client";

export type PrismaRole = Prisma.rolesGetPayload<{
    select: {
        id: true,
        name: true,
        description: true,
        created_at: true
    }
}>

@Injectable()
export class PrismaRoleRepository implements RoleRepository {
    private readonly logger = new Logger(PrismaRoleRepository.name)
    constructor (
        private readonly prismaRole: PrismaService
    ) {}

    getRoles(): ResultAsync<Role[], Error> {
        return ResultAsync.fromThrowable(
            async() => {
                const found = await this.prismaRole.roles.findMany({
                    select: {
                        id: true,
                        name: true,
                        description: true,
                        created_at: true
                    }
                })

                if (!found) {
                    throw new Error('There are no roles in database')
                }

                return found.map((role) => this.toRole(role))
            },
            (err) => {
                this.logger.error(err)
                return new Error("Error al encontrar rol")
            }
        )()
    }

    createRole(role: Role): ResultAsync<void, Error> {
        return ResultAsync.fromThrowable(
            async() => {
                await this.prismaRole.roles.create({
                    data: {
                        name: role.name,
                        description: role.description,
                    }
                })
            },
            (err) => {
                this.logger.log(err)
                return new Error("Error al insertar nuevo Rol")
            }
        )()
    }

    private toRole(prismaRoleData: PrismaRole): Role {
        return Role.fromPrimitives({
            id: prismaRoleData.id,
            name: prismaRoleData.name,
            description: prismaRoleData.description || "",
            createdAt: prismaRoleData.created_at?.toDateString() || ""
        })
    }
}