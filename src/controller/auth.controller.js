const logger = require('../middlewares/logger');
const AuthService=require('../services/auth.service');

class AuthController{

    async registerController(req,res){
       try{
        const {username,email,password}= req.body;

        if(username == "" || email == "" || password == ""){
            return res.status(400).json({message:"All fields are required"});
        }

        const user= await AuthService.registerUser({username,email,password});

        res.status(201).json({
            message: "Successful register",
            userId: user._id
        });

       }catch(error){
        logger.debug(`Register Controller error: ${error.message}`);
        res.status(500).json({message: error.message});
       }
    }

    async loginController(req,res){
        try{
            const {email,password}=req.body;

            if(email == null || password == null){
                return res.status(400).json({message:"All fields are required"});
            }

            const token= await AuthService.loginUser({email,password});

            return res.status(200).json({
                message: "Successful login",
                token : token
            });

        }catch(error){
            logger.debug(`Login Controller error: ${error.message}`);
            res.status(500).json({message: error.message});
        }
    }

}

module.exports=new AuthController();