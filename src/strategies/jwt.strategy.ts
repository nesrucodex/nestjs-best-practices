import { Injectable, UnauthorizedException } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { PassportStrategy } from "@nestjs/passport";
import { Request } from "express";
import { ExtractJwt, Strategy } from 'passport-jwt';
import { Config } from "src/config/app.config";
import { DatabaseService } from "src/database/database.service";
import { JwtPayload } from "src/interface/index.interface";

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
    constructor(private dbService: DatabaseService, configService: ConfigService<Config>) {
        super({
            jwtFromRequest: ExtractJwt.fromExtractors([(req: Request) => {
                let token: string | null = null
                if (req && req.cookies) {
                    token = req.cookies['access_token'] as string
                }

                console.log("JWT Token from Cookie:", token);

                return token
            }]),
            ignoreExpiration: false,
            secretOrKey: configService.get('JWT_SECRET') as string,
        });
    }

    // Whatever this returns is appended to 'req.user'
    async validate(payload: JwtPayload) {
        console.log("JWT Payload:", payload);
        const user = await this.dbService.user.findUnique({
            where: {
                id: payload.userId
            }
        })

        if (!user) {
            throw new UnauthorizedException()
        }

        return user
    }

}