import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { JwtStrategy } from 'src/strategies/jwt.strategy';
import { ConfigService } from '@nestjs/config';
import { Config } from 'src/config/app.config';
import { UsersModule } from 'src/users/users.module';

@Module({
  imports: [
    PassportModule, // manager
    JwtModule.registerAsync({ // allow accessing jwtService
      global: true,
      inject: [ConfigService],
      useFactory(configService: ConfigService<Config>) {
        return {
          secret: configService.get("JWT_SECRET"),
          signOptions: {
            expiresIn: '1d'
          }
        }
      },
    }),
    UsersModule
  ],
  providers: [AuthService, JwtStrategy], // JwtStrategy added to make it initialized by nest ioc container and manage its dependencies
  controllers: [AuthController]
})
export class AuthModule { }
