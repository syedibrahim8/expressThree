import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express()
const port = process.env.PORT

app.get("/",(req,res)=>{
    try {
        res.status(200).json({msg:"welcome"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})
app.get("/home",(req,res)=>{
    try {
        res.status(200).json({msg:"welcome to home"})
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})
app.listen(port,()=>{
    console.log(`SERVER IS ALIVE http://localhost:${port}`);
})