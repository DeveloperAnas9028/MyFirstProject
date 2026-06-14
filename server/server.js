import express from "express";
import cors from "cors";
import  connectDB from "./config/db.js"
import mongoose from "mongoose";

import authRoutes from "./routes/authRoutes.js"
import productRoutes from "./routes/productRoutes.js"
import userRoutes from "./routes/userRoutes.js"
import orderRoutes from "./routes/orderRoutes.js"
import dotenv from 'dotenv';
dotenv.config();

const app = express()
const PORT = process.env.PORT || 5000
connectDB()

app.use(cors())
app.use(express.json())

app.use("/api/auth", authRoutes)
app.use("/api/products", productRoutes)
app.use("/api/users", userRoutes)
app.use("/api/orders", orderRoutes)

app.get("/", (req,res)=>{
res.send("API Running")
})


app.listen(PORT, ()=>{
console.log(`Server running on port ${PORT}`)
})
