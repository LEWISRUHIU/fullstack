import express from "express";
import morgan from "morgan";
import mongoose from "mongoose";
import helmet from "helmet";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/product.route.js";


dotenv.config()
const app = express()
// middleware
const allowedOrigins = [
    "http://localhost:5173",
    "https://mongodb-crud-plum.vercel.app"
]
app.use(cors({allow: "allowedOrigins", credentials:true}))
app.use(helmet())
app.use(morgan("dev"))
app.use(express.json())

app.use(express.urlencoded({extended:false}))

const PORT = process.env.PORT || 5000
app.use("/api/products",router)

app.get("/",(req,res)=>{
    res.send("welcome to mongoDB")
})

mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("connected to database");
//     app.listen(PORT,()=>{
//     console.log(`server is running on port : http://localhost:${PORT}`)
// })
})
.catch((error)=>{
    console.error("connection failed",error)
})

export default app