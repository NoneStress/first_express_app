import router from "./routes/users.js"
import express from "express"

const userRouter = router

const app = express()

app.use("/users", userRouter);

app.listen(3000, () => {
    console.log("server start listenning at port 3000")
})