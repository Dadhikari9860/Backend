const mongoose=require('mongoose');
main().then((res)=>{
    console.log("connection successful");
}).catch((err)=>console.log(err))

async function main(){
     await mongoose.connect("mongodb://127.0.0.1:27017/test");
}

const userSchema=new mongoose.Schema({
    name:String,
    email:String,
    age:Number
});


const User =mongoose.model('User',userSchema);

// const user1=new User({name:"dinesh",email:"dinesh@gmail.com",age:23});
// const user2=new User({name:"dada",email:"dinda@gmail.com",age:22});

// user2.save().then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.log(err)
// })

// user1.save()



// User.insertMany([

//     {name:"nirpa",email:"nirp@gmail.com",age:50},
//         {name:"peter",email:"peter@gmail.com",age:30},
//             {name:"bruce",email:"burce@gmail.com",age:32},


// ]).then((res)=>{
//     console.log(res)
// })

// User.findById({_id:"68e25cf5f701eb4adab8e94e"}).then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.log(err);
// })



//update return query 

// User.updateOne({name:"bruce"},{age:49}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err)
// })


// User.updateMany({age:{$gt:48}},{age:55}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err)
// })




// User.findOneAndUpdate({name:"bruce"},{age:45},{new:true}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err)
// })


// User.deleteMany({age:42}).then((res)=>{
//     console.log(res);
// }).catch((err)=>{
//     console.log(err)
// })



User.findByIdAndDelete("68e25c3a6fb7bafa02ef310f").then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err)
})

