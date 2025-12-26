const logger = require("./logger");
const util=require('../utils/jwt.util');
const Repositories=require('../repositories/user.repositories');


class AuthMiddleware{

    async auth(req,res,next){
        try{

            const header=req.headers.authorization || '';

            if(!header.startsWith('Bearer ')){
                return res.status(401).json({message: "Unauthorized"});
            }

            const token=header.split(' ')[1];

            if(!token){
                return res.stauts(401).json({message: "Unauthorized"});
            }

            const decoded= util.verify(token);

            const user=await Repositories.findByUserId(decoded.userId);

            if(!user){
                return res.status(401).json({message: "Unauthorized"});
            }

            req.user=user;

            next();

        }catch(error){
            logger.debug(`Auth Middleware error: ${error.message}`);
            res.status(500).json({message: error.message});
        }
    }

}

module.exports=new AuthMiddleware();