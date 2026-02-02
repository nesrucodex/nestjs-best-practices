import { UserCreateInputSchema, UserSchema } from "src/auth/auth.schema";
import { ApiSuccessResponseSchema } from "src/validation/common.schema";
import { z } from "zod/v4";

export const UserUpdateInputSchema = UserCreateInputSchema.partial()
export type UserUpdateInput = typeof UserUpdateInputSchema

export const UserUpdateResponseSchema = ApiSuccessResponseSchema(z.object({
    user: UserSchema
}))

