const mongoose=require('mongoose');
const personSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    age:{
        type:Number
    },
    workType:{
        type:String,
        enum:["chef","waiter","manager"]
    },
    address:{
        type:String,
    },
    email:{
      type:String,
      required:true,
      unique:true
    },
    salary:{
        type:Number
    }
})

module.exports=mongoose.model("user",personSchema);