const express=require('express');
const db=require('./db');
require('dotenv').config();
const app=express();
const bodyParser=require('body-parser');
const passport=require('./auth')
app.use(bodyParser.json());


const logRequest=(req,res,next)=>{
    console.log(`[${new Date().toLocaleString()}] Request URL:${req.originalUrl}`);
    next();
}
app.use(logRequest);

const authmiddleware= passport.authenticate('local',{session:false});

app.use(passport.initialize());
app.get("/",(req,res)=>{
    res.send("welcome here");
});
const personRoutes=require('./routes/personRoute');
 
app.use('/person',personRoutes);

const menuItem=require('./routes/menuRoute');
app.use('/menu',menuItem)

const PORT=process.env.PORT||3000;
app.listen(PORT,()=>{
console.log("server is started at 3000");
})