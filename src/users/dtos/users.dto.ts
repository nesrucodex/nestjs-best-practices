import { createZodDto } from "nestjs-zod";
import { UserSchema } from "src/auth/auth.schema";
import { ApiSuccessResponseSchema } from "src/validation/common.schema";
import { z } from "zod/v4";

export const UserResponseSchema = ApiSuccessResponseSchema(z.object({
    user: UserSchema
}))

export class UserResponseDto extends createZodDto(UserResponseSchema) { }