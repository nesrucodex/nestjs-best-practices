import { Controller, Get, Param, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiOperation, ApiParam, ApiResponse, ApiTags } from '@nestjs/swagger';
import { UserDto } from 'src/auth/auth.dto';
import { AuthGuard } from '@nestjs/passport';
import { IdParamDto } from 'src/validation/common.dto';

@Controller('users')
@ApiTags('Users')
export class UsersController {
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
    @ApiParam({ name: 'id', description: 'User ID', example: 'cmkzh6jf10000scs2c9iwtpqp' })
    @ApiOperation({ summary: 'Get user by ID' })
    @ApiResponse({ type: UserDto, status: 200 })
    async getUserById(@Param() param: IdParamDto) {
        const user = await this.usersService.getUserById(param.id);
        return { user };
    }

    




}
