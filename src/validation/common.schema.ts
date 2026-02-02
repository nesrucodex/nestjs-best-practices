import * as z from 'zod/v4';

export const ApiSuccessResponseSchema = <T extends z.ZodTypeAny>(dataSchema: T) =>
  z.object({
    success: z.literal(true),
    data: dataSchema,
    message: z.string(),
  });

  
export const PaginationSchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(20),
  search: z.string().nullable().optional()
});


export const IdParamSchema = z.object({
  id: z.cuid().meta({
    example: 'cmkzh6jf10000scs2c9iwtpqp'
  })
})

export const ModelSchema = z.object({
  id: z.cuid().meta({
    example: 'cmkzh6jf10000scs2c9iwtpqp'
  }),
  // Coerce the Date object to a string, then validate the format
  createdAt: z.coerce.string().pipe(z.iso.datetime()).meta({
    example: '2023-10-01T12:00:00Z'
  }),
  updatedAt: z.coerce.string().pipe(z.iso.datetime()).meta({
    example: '2023-10-01T12:00:00Z'
  })
})

export type Pagination = z.infer<typeof PaginationSchema>;
export type ApiSuccessResponse<T> = z.infer<ReturnType<typeof ApiSuccessResponseSchema<z.ZodType<T>>>>;
