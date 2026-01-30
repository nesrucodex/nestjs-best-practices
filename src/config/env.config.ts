export const loadEnv = () => {
    return {
        PORT: +(process.env.PORT || "3001")
    }
}