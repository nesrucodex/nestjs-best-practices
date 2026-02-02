import { BadRequestException, Body, Controller, Delete, Get, Logger, Param, Patch, Req, UploadedFile, UseGuards, UseInterceptors } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiBody, ApiConsumes, ApiOkResponse, ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserDto } from 'src/auth/auth.dto';
import { AuthGuard } from '@nestjs/passport';
import { IdParamDto } from 'src/validation/common.dto';
import { UpdateUserResponseDto, UserUpdateInputDto } from './dtos/update-user.dto';
import { UserDeleteResponseDto } from './dtos/delete-user.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import { userProfileMulterOptions } from 'src/utils/multer-options';
import { Request } from 'express';
import { User } from 'src/generated/prisma/client';
import { UserResponseDto } from './dtos/users.dto';

@Controller('users')
@ApiTags('Users')
export class UsersController {
    private logger = new Logger("UsersController")
    constructor(private readonly usersService: UsersService) { }

    @Get("/")
    @UseGuards(AuthGuard('jwt'))
    @ApiOperation({ summary: 'Get all users' })
    @ApiResponse({ type: UserDto, isArray: true, status: 200 })
    async getAllUsers() {
        const users = await this.usersService.getAllUsers();
        return { users };
    }

    @Get("/:id")
    @UseGuards(AuthGuard('jwt'))
    @ApiParam({
        name: "id",
    })
    @ApiOperation({ summary: 'Get user by ID' })
    @ApiResponse({ type: UserDto, status: 200 })
    async getUserById(@Param() param: IdParamDto) {
        console.log({ param })
        const user = await this.usersService.getUserById(param.id);
        return { user };
    }

    @Patch("/:id")
    @UseGuards(AuthGuard('jwt'))
    @ApiParam({
        name: "id",
    })
    @ApiOperation({ summary: 'Update user by ID' })
    @ApiOkResponse({ type: UpdateUserResponseDto })
    async updateUser(@Param() param: IdParamDto, @Body() body: UserUpdateInputDto) {
        const user = await this.usersService.updateUser(param.id, body);
        return { user };
    }

    @Delete("/:id")
    @ApiOkResponse({ type: UserDeleteResponseDto })
    async deleteUser(@Param() param: IdParamDto) {
        const user = await this.usersService.deleteUser(param.id);
        return { user };
    }

    @Patch("/:id/profile-picture")
    @UseGuards(AuthGuard('jwt'))
    @UseInterceptors(FileInterceptor('file', userProfileMulterOptions))
    @ApiConsumes('multipart/form-data')
    @ApiOperation({ summary: 'Upload user profile picture' })
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: { type: 'string', format: 'binary' },
            },
        },
    })
    @ApiOkResponse({ type: UserResponseDto })
    async uploadProfilePicture(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
        this.logger.log({ file })
        if (!file) {
            throw new BadRequestException('No file uploaded')
        }

        const path = file.path
        const authUser = req.user as User

        const user = await this.usersService.updateUserProfilePicture(authUser.id, path)

        return { user }
    }



}
