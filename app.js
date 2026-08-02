import express from "express"
import userRouter from "./routes/user.route.js"
import videoRouter from "./routes/video.routes.js";

const app = express()


import userRoutes from "./routes/user.route.js"
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
import cookieParser from "cookie-parser";

app.use(cookieParser());

app.use("/api/v1/user",userRouter)
app.use("/api/v1/videos",videoRouter)

app.listen(process.env.PORT,()=>{
    console.log(`server is running at http://localhost:${process.env.PORT}`)
})

export { app }