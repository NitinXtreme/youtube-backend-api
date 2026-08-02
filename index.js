import express from "express"
import dotenv from "dotenv"
dotenv.config()
import { app } from "./app.js"
import connectDb from "./config/db.js"





connectDb();
app.listen(process.env.PORT,()=>{
    console.log(`Server is running on port ${process.env.PORt}`);
})
