import { Injectable } from '@nestjs/common';
import { DatabaseService } from 'src/database/database.service';
import { TodoCreateInputDto } from './dtos/create-todo.dto';
import { PaginationDto } from 'src/validation/common.dto';
import { TodoWhereInput } from 'src/generated/prisma/models';
import { Todo } from 'src/generated/prisma/client';

@Injectable()
export class TodosService {
    constructor(private dbService: DatabaseService) { }

    createTodo = async (creatorId: string, data: TodoCreateInputDto) => {
        const todo = await this.dbService.todo.create({
            data: { ...data, userId: creatorId }
        })

        return todo;
    }

    sanitizeTodo = (todo: Todo) => {
        const { createdAt, updatedAt } = todo
        return {
            ...todo,
            createdAt: createdAt.toISOString(),
            updatedAt: updatedAt.toISOString()
        }
    }

    findAllTodos = async (query: PaginationDto) => {
        const where: TodoWhereInput = {}
        if (query.search) {
            where.title = {
                contains: query.search
            }
        }
        const todos = await this.dbService.todo.findMany({
            where,
            orderBy: {
                createdAt: 'desc'
            },
            skip: (query.page - 1) * query.limit,
            take: query.limit,
            include: {
                user: false
            }
        })

        return todos.map(this.sanitizeTodo)
    }


    findTodoByIdOrThrow = () => { }
    updateTodo = () => { }
    deleteTodo = () => { }
}
