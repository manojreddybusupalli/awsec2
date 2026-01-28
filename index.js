const express=require("express");
const app=express();

app.get("/",(req,res)=>{
    res.send("welcome to AWS ec2 in homepage");
})


app.listen(3000,()=>{
    console.log("surver is running on port 3000");
});