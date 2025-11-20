import express from "express";
import dotenv from "dotenv";
dotenv.config();

const app = express()
app.use(express.json());
const port = process.env.PORT;

app.post("/login",(req,res)=>{
    try {
    // let data = req.body
    let email = req.body.email;
    let pass = req.body.pass
    if(pass.length<4){
        return res.status(504).json({msg:"password is too short"})
    }
    let output = `email is ${email} and its password is ${pass}`
    res.status(200).json({msg:output});
    } catch (error) {
        console.log(error);
        res.status(500).json({msg:error})
    }
})
app.listen(port,()=>{
    console.log(`Server start http://localhost:${port}`);
})