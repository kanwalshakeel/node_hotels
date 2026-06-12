const express=require('express');
const router=express.Router();
const users=require('../models/person')


router.post('/',async(req,res)=>{
    try{
     const data=req.body;
     const person= new users(data);
      await person.save();
      res.status(200).send("data saved successfully")
    }

    catch(error){
     res.status(500).send("server error")
     console.log(error);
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
module.exports=router;