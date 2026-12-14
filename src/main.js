

import express from "express"
import {connectDB} from "./db/connection.DB.js"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())
await connectDB(app)
app.get("/",(req,res,next)=>{
res.json({message : "saraha server"})
})