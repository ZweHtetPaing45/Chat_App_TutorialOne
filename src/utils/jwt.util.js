const jwt=require('jsonwebtoken');

class JWTUtil{

    sign(payload){
        return jwt.sign(payload,process.env.JWT_SECRET,{expiresIn: process.env.JWT_EXPIRE});
    }

    verify(token){
        return jwt.verify(token,process.env.JWT_SECRET);
    }

}

module.exports=new JWTUtil();