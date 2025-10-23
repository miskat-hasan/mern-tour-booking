import { configDotenv } from "dotenv";
import path from "path";

configDotenv({ path: path.join(process.cwd(), ".env") })

export default {
    port: process.env.PORT,
    database_url: process.env.MONGODB_URL as string,
    node_env: process.env.NODE_ENV,
    jwt_secret: process.env.JWT_SECRET as string,
}