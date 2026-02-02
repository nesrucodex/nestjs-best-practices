import { ApiSuccessResponseSchema } from "src/validation/common.schema";
import { TodoResponseSchema } from "./todo.dto";
import { z } from "zod/v4";
import { createZodDto } from "nestjs-zod";

export const TodoFindOneResponseSchema = ApiSuccessResponseSchema(
    z.object({
        todo: TodoResponseSchema
    })
)

export const TodoFindManyResponseSchema = ApiSuccessResponseSchema(
    z.object({
        todos: z.array(TodoResponseSchema)
    })
)

// Dtos
export class TodoFindOneResponseDto extends createZodDto(TodoFindOneResponseSchema) { }
export class TodoFindManyResponseDto extends createZodDto(TodoFindManyResponseSchema) { }