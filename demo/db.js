const mongosse=require('mongoose');
mongosse.connect("mongodb://localhost:27017/hotels");
const db=mongosse.connection;

db.on("connected",()=>{
    console.log("connected");
})

module.exports=db;