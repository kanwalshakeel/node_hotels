const mongoose=require('mongoose');
require('dotenv').config();
// mongosse.connect("mongodb://localhost:27017/hotels");
const DBURL=process.env.DB_URL;
mongoose.connect(DBURL)
const db=mongoose.connection;

db.on("connected",()=>{
    console.log("connected");
})

module.exports=db;