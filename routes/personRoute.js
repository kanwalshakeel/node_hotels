const express=require('express');
const router=express.Router();
const users=require('../models/person')
const {jwtmiddleware,generateToken}=require('../jwt');

router.post('/signup',async(req,res)=>{
    try{
     const data=req.body;
     const person= new users(data);
      await person.save();
      const payload={
        id:person.id,
        username:person.username
      }
      const token=generateToken(payload);
      console.log(token)
      res.status(200).send("data saved successfully")
    }

    catch(error){
     console.log(error);
     res.status(500).send("server error")
    }
})

router.post('/login',async(req,res)=>{
    try{
     const {username,password}=req.body;
     const user=await users.findOne({username:username})
     if(!user || !(await user.comparepassword(password))){
        return res.status(404).json({message:"invalid username or password"});}
     
    const payload={
         id:user.id,
         username:user.username
    }
    const token=generateToken(payload);
    res.json(token)

     

      
    }
    catch(error){
        console.log(error);
     res.status(500).send("server error")
    }
})


router.get('/profile',jwtmiddleware,async(req,res)=>{
    try{
        const userdata=req.userpayload;
        const id=userdata.id;
        const response=await users.findById(id);
        res.status(200).json(response)
    }
    catch(error){
       console.log(error);
       res.status(500).send("server error")
    }
})



router.get('/',async(req,res)=>{
    try{

        const data=await users.find();
        console.log("data fetched")
        res.status(200).json(data);
    }
    catch(error){
        res.status(500).json({error:'server error'});
    }
})

router.get('/:workType',async (req,res)=>{
    try{

        const workType=req.params.workType;
        if(workType=='chef' || workType=='waiter' ||  workType=='manager'){ 
        const data=await users.find({workType:workType})
        // console.log(data);
        res.status(200).json(data);
    
    }
    else {
            res.status(400).json({ error: 'Invalid work type provided' });
        }
    }
    catch{
         res.status(500).json({error:'server error'});
    }
})

router.delete('/:id',(req,res)=>{
    try{
        const id=req.params.id;
        const response=user.findByIdAndRemove(id);
        if(!response) return res.status(404).json({error:"user not found"});
        console.log("user deleted");
        res.status(200).json({message:"user deleted successfully"});

    }
    catch(error){
        console.log(error);
         res.status(500).json({error:'server error'});
    }
})
module.exports=router;