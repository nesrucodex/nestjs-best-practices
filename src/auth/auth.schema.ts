import { ModelSchema } from 'src/validation/common.schema';
import * as z from 'zod/v4';

export const UserSchema = ModelSchema.extend({
    username: z.string().min(3, 'username has to be at least 3 characters long.').meta({
        example: 'nesru codex',
    }),
    phoneNumber: z.string().meta({
        example: "+251962875515"
    }),
    password: z.string().min(6).meta({
        example: "strongPassword123"
    }),
    imageUrl: z.string().nullable().optional().meta({
        example: '/uploads/profiles/profile-1769795549701-346397329.png'
    })
}).describe("User")

export const UserCreateInputSchema = UserSchema.pick({
    username: true,
    phoneNumber: true,
    password: true
})

export const UserLoginInputSchema = UserSchema.pick({
    username: true,
    password: true
})


export type UserCreateInput = z.infer<typeof UserCreateInputSchema>
export type UserLoginInput = z.infer<typeof UserLoginInputSchema>


