const jwt=require('jsonwebtoken');

const jwtmiddleware=(req,res,next)=>{
    const token=req.headers.authorization.split(' ')[1];
    if(!token) return res.status(401).json({error:"unauthorized"});
        try{
            const decoded=jwt.verify(token,process.env.jwt_secretKey);
            req.userpayload=decoded;
            next();
        }
        catch(error){
        console.log(error);
        res.status(401).json({error:"invalid toekn"})        }
  
}

const generateToken=(userdata)=>{
    return jwt.sign(userdata,process.env.jwt_secretKey,{ expiresIn: '1h' });
}

module.exports={jwtmiddleware,generateToken};