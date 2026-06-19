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
    if(!person.isModified('password'))  
        return ;
    try{
      const hashpassword=await bcrypt.hash(person.password,salt);
      person.password=hashpassword;
    
    }
    catch(error){
      
        throw error;
        
    }
})

personSchema.methods.comparepassword=async function(candidatepassword){

    try{

    const ismatch=await bcrypt.compare(candidatepassword,this.password)
    return ismatch;
    }
    catch(error){
        throw error;
    }
}

module.exports=mongoose.model("user",personSchema);