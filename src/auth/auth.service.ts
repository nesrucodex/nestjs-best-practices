import { ConflictException, Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { DatabaseService } from 'src/database/database.service';
import { UserCreateInput } from 'src/generated/prisma/models';
import { LibsService } from 'src/libs/libs.service';
import { UsersService } from 'src/users/users.service';

@Injectable()
export class AuthService {
    constructor(private dbService: DatabaseService, private libsService: LibsService, private jwtService: JwtService, private usersService: UsersService) { }

    registerUser = async (payload: UserCreateInput) => {
        const existingUser = await this.dbService.user.findFirst({
            where: {
                OR: [
                    { username: payload.username },
                    { phoneNumber: payload.phoneNumber }
                ]
            },
            select: { username: true, phoneNumber: true } // Only fetch what you need to check
        });

        if (existingUser) {
            const field = existingUser.username === payload.username ? 'username' : 'phoneNumber';
            throw new ConflictException(`User already exists with this ${field}`);
        }

        const { password } = payload

        const hashedPassword = await this.libsService.hashPassword(password);

        return this.dbService.user.create({
            data: { ...payload, password: hashedPassword }
        })
    }

    login = async ({ username, password }: { username: string, password: string }) => {
        const user = await this.dbService.user.findUnique({
            where: { username }
        });

        if (!user) {
            throw new Error('Invalid username or password');
        }

        const isPasswordValid = await this.libsService.verifyPassword(password, user.password);

        if (!isPasswordValid) {
            throw new Error('Invalid username or password');
        }

        const accessToken = this.jwtService.sign({ userId: user.id, sub: user.id });

        return { accessToken };
    }


    getUserProfile = async (userId: string) => {
        const user = await this.usersService.getUserById(userId);
        return user;
    }
}
