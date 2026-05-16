import { Inject, Injectable, Logger } from "@nestjs/common";
import { type ConfigType } from "@nestjs/config";
import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import prismaConfig from "../../config/prisma.config";
import { PrismaClient } from "./generated/client";

@Injectable()
export class PrismaService extends PrismaClient {
    constructor(
        @Inject(prismaConfig.KEY)
        configuration: ConfigType<typeof prismaConfig>,
    ) {
        const adapter = new PrismaMariaDb({
            host: configuration.databaseHost,
            user: configuration.databaseUser,
            password: configuration.databasePassword,
            database: configuration.databaseName,
            port: parseInt(configuration.databasePort || '2121'),
        })

        const logger = new Logger('PrismaService')
        logger.log(configuration.databaseUrl, "Url")
        logger.log(adapter, "Adapter")
        logger.log(configuration.databaseUser, "User")
        logger.log(configuration.databasePassword, "Password")
        logger.log(configuration.databaseName, "Database")
        logger.log(configuration.databaseHost, "Host")
        logger.log(configuration.databasePort, "Port")

        super({ adapter })

    }
}