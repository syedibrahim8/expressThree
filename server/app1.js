import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json()); // compulsory in 'post' to take data from the user
const port = process.env.PORT;

// POST API
// Reason:to take data from user

// how to make a post api
// 1. add => app.use(express.json())
// 2. use req code let data = req.body
app.post("/register",(req,res)=>{
    try {
    let data = req.body;
    console.log(data);
    res.status(200).json(data);
    } catch (error) {
    res.status(500).json({msg:error})
    }
})
app.listen(port,()=>{
    console.log(`Server start http://localhost:${port}`);
})