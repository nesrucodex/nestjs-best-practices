import { Injectable, NotFoundException } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { UserUpdateInputDto } from './dtos/update-user.dto';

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

    findUserById = async (id: string) => {
        const user = await this.dbService.user.findUnique({
            where: {
                id
            }
        })

        return user
    }

    findUserByIdOrThrow = async (id: string) => {
        const user = await this.findUserById(id);
        if (!user) {
            throw new NotFoundException(`User not found with ID ${id}.`);
        }
        return user;
    }

    updateUser = async (id: string, data: UserUpdateInputDto) => {
        const user = await this.dbService.user.update({
            where: {
                id
            },
            data
        })

        return user;
    }


    deleteUser = async (id: string) => {
        await this.findUserByIdOrThrow(id);
        const user = await this.dbService.user.delete({
            where: {
                id
            }
        })
        return user;
    }

    updateUserProfilePicture = async (userId: string, path: string) => {
        await this.getUserById(userId)
        const updatedUser = await this.dbService.user.update({
            where: {
                id: userId
            },
            data: {
                imageUrl: path
            }
        })

        return updatedUser
    }
}
