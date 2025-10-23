import { app } from "./app";
import { connectDB } from "./config/db";
import env from "./config/env";

const start = () => {
    connectDB()

    app.listen(env.port, () => {
        console.log(`✅ App is running on http://locahost:${env.port}`)
    })

}

start()