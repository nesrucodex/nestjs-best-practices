import { createZodDto } from "nestjs-zod";
import { UserUpdateInputSchema, UserUpdateResponseSchema } from "../schema/update-user.schema";

export class UserUpdateInputDto extends createZodDto(UserUpdateInputSchema) { }
export class UpdateUserResponseDto extends createZodDto(UserUpdateResponseSchema) { }