import express from "express";

const app = express();
const port = process.env.PORT;

app.get("/health",(req,res)=>{
    res.status(200).json({
        message: "App is currently running"
    })
});

app.listen(port,()=>{
    console.log(`Server is running at ${port}`)
})
