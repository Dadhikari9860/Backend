const mongoose=require('mongoose')
const Chat=require('./models/chat.js');


main().then(()=>{
    console.log("connection successfully");
}).catch((err)=>console.log(err))
async function main(){
    await mongoose.connect("mongodb://127.0.0.1/whatsapp");
}

Chat.insertMany([
    
    {
    from:"neha",
    to:"priya",
    msg:"send me your exam sheet",
    created_at:new Date()
},

    {
    from:"dinesh",
    to:"nirpa",
    msg:"send me your exam sheet",
    created_at:new Date()
},
    {
    from:"mahesh",
    to:"jagat",
    msg:"send me your exam sheet",
    created_at:new Date()
}
,    {
    from:"helina",
    to:"melina",
    msg:"send me your exam sheet",
    created_at:new Date()
}



])
