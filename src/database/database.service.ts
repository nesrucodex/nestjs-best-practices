// import "dotenv/config"
import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaPg } from '@prisma/adapter-pg';
import { Config } from 'src/config/app.config';
import { PrismaClient } from 'src/generated/prisma/client';

@Injectable()
export class DatabaseService extends PrismaClient implements OnModuleInit, OnModuleDestroy {
    constructor(configService: ConfigService<Config>) {
        const adapter = new PrismaPg({
            connectionString: configService.get('DATABASE_URL'),
        })

        super({
            adapter,
            log: ['info', 'query', 'warn', 'error'],
        });
    }
    async onModuleInit() {
        await this.$connect();
    }

    async onModuleDestroy() {
        await this.$disconnect();
    }
}
