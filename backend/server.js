import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());


app.post("/api/enquiry",(req,res)=>{

const {name,email,phone}=req.body;


if(!name || !email || !phone){

return res.status(400).json({

success:false,

message:"All fields are required"

});

}


res.json({

success:true,

message:"Registration submitted successfully"

});


});


app.listen(process.env.PORT,()=>{

console.log(
`Server running on ${process.env.PORT}`
);

});