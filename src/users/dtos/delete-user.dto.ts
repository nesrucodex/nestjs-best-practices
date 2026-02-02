import { createZodDto } from "nestjs-zod";
import { ApiSuccessResponseSchema } from "src/validation/common.schema";
import z from "zod/v4";

const UserDeleteResponseSchema = ApiSuccessResponseSchema(z.object({
    data: z.null()
}))

export class UserDeleteResponseDto extends createZodDto(UserDeleteResponseSchema) { }