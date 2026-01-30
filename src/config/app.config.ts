import z from "zod";

const ConfigSchema = z.object({
    PORT: z.coerce.number().default(3000),
    JWT_SECRET: z.string().default("super-secret-default"),
    DATABASE_URL: z.string().url(),
})

export type Config = z.infer<typeof ConfigSchema>

const loadAppConfig = () => {
    const config = {
        PORT: process.env.PORT,
        JWT_SECRET: process.env.JWT_SECRET,
        DATABASE_URL: process.env.DATABASE_URL,
    }

    const parsedConfig = ConfigSchema.parse(config)

    return parsedConfig
}

export { loadAppConfig }
export default loadAppConfig