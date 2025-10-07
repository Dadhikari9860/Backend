const express=require('express');
const app =express();
const PORT=8080;

app.use(express.urlencoded({extended:true}));
app.use(express.json());
app.get("/register",(req,res)=>{
        let {user,password}=req.query;
    res.send(`Standard get response ${user}`)
})


app.post("/register",(req,res)=>{
    const{user,password}=req.body;
    res.send(`Standard post response ${user}`);
})

app.listen(PORT,()=>{
    console.log(`listing on ${PORT}`)
})