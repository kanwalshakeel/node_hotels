const passport=require('passport');
const LocalStrategy=require('passport-local').Strategy
const person=require('./models/person')

passport.use(new LocalStrategy(async(username,password,done)=>{
    try{

        const user=await person.findOne({username:username});
        if(!user)
          return done(null,false, {message:"incorrect username"})
       const matchpassword=user.comparepassword(password);
       if(matchpassword)
          return done(null,user)
       else
          return done(null,false,{message:"incorrect password"})
    }
    catch(error){
        console.log(error)
        return done(error);
    }
}))
module.exports=passport;