const mongoose=require('mongoose');
const bcrypt=require('bcryptjs')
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
    },
    username:{
        type:String
    },
    password:{
        type:String
    }
})

personSchema.pre('save',async function(){
  const person=this
    const salt= await bcrypt.genSalt(10);
    if(!person.isModified('password'))  return
        // return next();
    try{
      const hashpassword=await bcrypt.hash(person.password,salt);
      person.password=hashpassword;
    //   next();
    }
    catch(error){
      
        // return next(error);
        return error;
    }
})

personSchema.methods.comparepassword=async function(candidatepassword){

    try{
    const ismatch=await bcrypt.compare(candidatepassword,this.password)
    }
    catch(error){
        throw error;
    }
}

module.exports=mongoose.model("user",personSchema);