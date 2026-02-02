import { createZodDto } from "nestjs-zod";
import { UserSchema } from "src/auth/auth.schema";
import { ModelSchema } from "src/validation/common.schema";
import { z } from "zod/v4";

export const TodoSchema = ModelSchema.extend({
    title: z.string().min(1).max(255).meta({
        example: 'Buy groceries'
    }),
    description: z.string().max(1000).nullable().meta({
        example: 'Milk, Bread, Eggs, and Butter'
    }),
    isCompleted: z.boolean().default(false).meta({
        example: false
    }),
    userId: z.cuid().meta({
        example: 'cmkzh6jf10000scs2c9iwtpqp'
    }),
    user: z.lazy(() => UserSchema)
})

export const TodoResponseSchema = TodoSchema.omit({
    user: true,
})

export const TodoWithUserSchema = TodoResponseSchema.extend({
    user: TodoSchema.shape.user
})



export class TodoDto extends createZodDto(TodoSchema) { }
export class TodoResponseDto extends createZodDto(TodoResponseSchema) { }