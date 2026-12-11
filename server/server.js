import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDb from "./Config/db.js";
import Salesroutes from "./Routes/SalesRoutes.js";
dotenv.config();
const app=express();
connectDb();
app.use(express.json());
app.use(cors());
app.use("/api/Sales",Salesroutes);
const PORT=process.env.PORT|5000;
app.listen(PORT,()=>{
  console.log(`server is running on PORT ${PORT}`);
})