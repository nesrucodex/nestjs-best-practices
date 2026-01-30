import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';

@Injectable()
export class UsersService {
    constructor(private dbService: DatabaseService) { }
    getAllUsers = async () => {
        const users = await this.dbService.user.findMany({})
        return users;
    }

    getUserById = async (id: string) => {
        const user = await this.dbService.user.findUnique({
            where: {
                id
            }
        })

        if (!user) {
            throw new NotFoundException(`User not found with ${id}.`)
        }

        return user
    }
}
