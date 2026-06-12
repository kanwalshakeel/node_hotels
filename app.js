const express=require('express');
const db=require('./db');
require('dotenv').config();
const app=express();
const bodyParser=require('body-parser');
app.use(bodyParser.json());

app.get("/",(req,res)=>{
    res.send("welcome here");
});
const personRoutes=require('./routes/personRoute');
 
app.use('/person',personRoutes);

const menuItem=require('./routes/menuRoute');
app.use('/menu',menuItem)

const PORT=process.env.PORT||3000;
app.listen(PORT,(req,res)=>{
console.log("server is started at 3000");
})