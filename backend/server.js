
import dotenv from "dotenv"
dotenv.config();

import cookieParser from "cookie-parser";

import express from "express"
import cors from "cors"

import { connectDB } from "./db/connectDb.js";
import authRoutes from "./routes/auth.route.js"


const app=express();
const PORT=process.env.PORT || 5000;

app.use(cors({origin:"http://localhost:5173",credentials:true}));

app.use(express.json()) //allows to parse req with json under req.body
app.use(cookieParser());

app.use("/api/auth",authRoutes);




app.listen(PORT,()=>{
    connectDB()
    console.log(`server running on port ${PORT}`);
} );
