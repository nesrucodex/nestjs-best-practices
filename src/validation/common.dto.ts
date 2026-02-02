import { createZodDto } from "nestjs-zod";
import { IdParamSchema, PaginationSchema } from "./common.schema";

export class IdParamDto extends createZodDto(IdParamSchema) { }
export class PaginationDto extends createZodDto(PaginationSchema) { }