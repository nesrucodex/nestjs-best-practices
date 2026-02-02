import { createZodDto } from "nestjs-zod";
import { ApiSuccessResponseSchema } from "src/validation/common.schema";
import { TodoResponseSchema, TodoSchema } from "./todo.dto";
import z from "zod/v4";

export const TodoCreateInputSchema = TodoSchema.pick({
    title: true,
    description: true,
    isCompleted: true,
})

export type TodoCreateInput = z.infer<typeof TodoCreateInputSchema>;

// Response schema
export const TodoCreateResponseSchema = ApiSuccessResponseSchema(
    z.object({
        todo: TodoResponseSchema
    })
)

// Dtos
export class TodoCreateInputDto extends createZodDto(TodoCreateInputSchema) { }
export class TodoCreateResponseDto extends createZodDto(TodoCreateResponseSchema) { }
