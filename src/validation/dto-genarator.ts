import { createZodDto } from 'nestjs-zod';
import { z } from 'zod';

/**
 * Strictly typed version of createDto.
 * We use a generic constructor type to represent the DTO class.
 */
export function createDto<T extends z.ZodTypeAny>(
  schema: T,
  className: string
) {
  const DtoClass = createZodDto(schema);
  
  // Set the class name for better debugging and documentation
  Object.defineProperty(DtoClass, 'name', { value: className });
  
  return DtoClass;
}

/**
 * Batch create DTOs with full type safety.
 * Uses a Mapped Type to transform each schema into its corresponding DTO class.
 */
export function createDtos<T extends Record<string, z.ZodTypeAny>>(
  schemas: T
): { [K in keyof T]: ReturnType<typeof createDto<T[K]>> } {
  // We use an object literal and cast it once to the final mapped type 
  // to avoid 'any' inside the loop logic.
  const dtos = {} as { [K in keyof T]: ReturnType<typeof createDto<T[K]>> };
  
  for (const key in schemas) {
    if (Object.prototype.hasOwnProperty.call(schemas, key)) {
      const className = key.replace(/Schema$/, 'Dto');
      dtos[key] = createDto(schemas[key], className);
    }
  }
  
  return dtos;
}