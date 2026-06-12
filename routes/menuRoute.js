const express=require('express');
const menuItem = require('../models/menuItem');
const router=express.Router();

router.post('/',async(req,res)=>{
    try{
        const data=req.body;
        const response=new menuItem(data);
        await response.save();
        console.log("menu item saved successfully")
        res.status(200).json(response);
    }
    catch(error){
        console.log(error);
     res.status(500).json({error:"server error"});
    }
})

router.get('/',async(req,res)=>{
    try{
     const response=await menuItem.find();
     console.log("menu fetched")
     res.status(200).json(response);

    }
    catch(error){
console.log(error);
     res.status(500).json({error:"server error"});
    }
})

router.get('/:taste',async(req,res)=>{
    try{

        const data=req.params.taste;
        if(data=="spicy" || data=="sour" || data=="sweet"){
        const response=await menuItem.find({taste:data})
        res.status(200).json(response);}
        else{
            res.status(404).json({error:"invalid taste"})
        }
    }
    catch(error){
        console.log(error);
     res.status(500).json({error:"server error"});
    }
})


module.exports=router;