import { createZodDto } from "nestjs-zod";
import { IdParamSchema } from "./common.schema";

export class IdParamDto extends createZodDto(IdParamSchema) {}