import z from "zod";

const ConfigSchema = z.object({
    PORT: z.coerce.number().default(3000),
    JWT_SECRET: z.string().default("super-secret-default"),
    DATABASE_URL: z.string().url(),
    REDIS_URL: z.string().url().default('redis://localhost:6379'),
})

export type Config = z.infer<typeof ConfigSchema>

const loadAppConfig = () => {
    const config = process.env

    const parsedConfig = ConfigSchema.parse(config)

    return parsedConfig
}

export { loadAppConfig }
export default loadAppConfig