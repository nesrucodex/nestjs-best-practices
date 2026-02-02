import { Body, Controller, Delete, Get, Patch, Post, Query, Req, UseGuards } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';
import { Request } from 'express';
import { TodosService } from './todos.service';
import { User, UserRole } from 'src/generated/prisma/client';
import { TodoCreateInputDto, TodoCreateResponseDto } from './dtos/create-todo.dto';
import { ApiBadRequestResponse, ApiCookieAuth, ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { PaginationDto } from 'src/validation/common.dto';
import { Roles } from 'src/decorators/roles.decorator';
import { RolesGuard } from 'src/guards/roles.guard';
import { ZodSerializerDto } from 'nestjs-zod';
import { TodoFindManyResponseDto } from './dtos/get-todo.dto';

@ApiCookieAuth()
@Controller('todos')
@UseGuards(AuthGuard('jwt'))
export class TodosController {
    constructor(private todoService: TodosService) { }

    @ApiOperation({ summary: 'Create todo' })
    @ApiCreatedResponse({ type: TodoCreateResponseDto })
    @ApiBadRequestResponse({ description: 'Invalid input data' })

    @Post('/')
    async createTodo(@Req() req: Request, @Body() body: TodoCreateInputDto) {
        const authUser = req.user as User
        const todo = await this.todoService.createTodo(authUser.id, body)
        return { todo }
    }

    @Get('/')
    @Roles(UserRole.ADMIN)
    @UseGuards(AuthGuard('jwt'), RolesGuard)
    // Api doc
    @ApiOperation({ summary: 'Get all todos' })
    @ApiOkResponse({ type: TodoFindManyResponseDto })
    @ApiBadRequestResponse({ description: 'Invalid input data' })
    
    @ZodSerializerDto(TodoFindManyResponseDto)
    async findAllTodos(@Query() query: PaginationDto) {
        const todos = await this.todoService.findAllTodos(query)
        return { data: { todos }, message: "Todo list" }
    }

    @Get(":id")
    findTodoByIdOrThrow() { }

    @Patch(":id")
    updateTodo() { }

    @Delete(":id")
    deleteTodo() { }
}
