const mongoose=require('mongoose');

main().then(()=>{
    console.log("connection successfully");
}).catch((err)=>console.log(err))

async function  main() {
    await mongoose.connect('mongodb://127.0.0.1/amazon');
}


const bookSchema=mongoose.Schema({
    title:{type:String,
        required:true,
        maxLength:20,
    },
    author:{
        type:String
    },
    price:{
        type:Number,
        min:[1,"Price is too low for Amazon selling"],
        
    },
    discount:{
        type:Number,
        default:0,
    },
    category:{
        type:String,
        enum:["friction","non-friction"]
    },
    genre:[String]
});

const Book=mongoose.model("Book",bookSchema);

// const book1=new Book({
//     title:"math",
//     author:"dinesh",
//     price:1200,
//     category:"friction"
// });

// book1.save().then((res)=>{
//     console.log(res)
// }).catch((err)=>{
//     console.log(err);
// })


Book.findByIdAndUpdate("68e3e47a23922d6da9576bd7",{price:-500},{runValidators:true}).then((res)=>{
    console.log(res);
}).catch((err)=>{
    console.log(err.errors.price.properties.message)
})