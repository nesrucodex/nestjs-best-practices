import { createZodDto } from "nestjs-zod";
import { UserCreateInputSchema, UserLoginInputSchema, UserSchema } from "./auth.schema";

export class UserDto extends createZodDto(UserSchema) { }
export class UserCreateDto extends createZodDto(UserCreateInputSchema) { }
export class UserLoginDto extends createZodDto(UserLoginInputSchema) { }