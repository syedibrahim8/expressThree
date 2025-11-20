import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express()
app.use(express.json());
const port = process.env.PORT;

app.post("/login",(req,res)=>{
    try {
    let data = req.body
    console.log(data);
    res.status(200).json({msg:"Login successfull"});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})
app.listen(port,()=>{
    console.log(`Server start http://localhost:${port}`);
})