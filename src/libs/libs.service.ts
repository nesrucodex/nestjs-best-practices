import * as bcrypt from 'bcrypt';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LibsService {
    private SALT = 10
    constructor() {}

    hashPassword = async (password: string) => {
        return bcrypt.hash(password, this.SALT);
    };

    verifyPassword = (password: string, hashedPassword: string) => {
        return bcrypt.compare(password, hashedPassword);
    };

}
