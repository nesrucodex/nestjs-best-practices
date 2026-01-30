import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';

import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { APP_FILTER, APP_INTERCEPTOR, APP_PIPE } from '@nestjs/core';
import { ZodSerializerInterceptor, ZodValidationPipe } from 'nestjs-zod';
import { HttpExceptionFilter } from './http-exception/http-exception.filter';
import { LibsModule } from './libs/libs.module';
import { SharedModule } from './shared/shared.module';
import loadAppConfig from './config/app.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [loadAppConfig]
    }),
    DatabaseModule,
    AuthModule,
    UsersModule,
    LibsModule,
    SharedModule,
  ],
  controllers: [AppController],
  providers: [AppService, {
    provide: APP_PIPE,
    useClass: ZodValidationPipe
  }, {
      provide: APP_INTERCEPTOR,
      useClass: ZodSerializerInterceptor
    }, {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    }],
})
export class AppModule { }
