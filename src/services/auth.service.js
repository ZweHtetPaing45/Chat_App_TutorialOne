const logger = require('../middlewares/logger');
const Repositories= require('../repositories/user.repositories');
const bcrypt=require('bcrypt');
const Util=require('../utils/jwt.util');
class AuthService{

     async registerUser({username,email,password}){
        try{
            const exist=await Repositories.findEmailUser(email);

            if(exist) throw new Error('already exist');

            const hashed=await bcrypt.hash(password,12);

            password= hashed;

        }catch(error){
            logger.debug(`Register Service Error ${error.message}`);
        }

        return await Repositories.CreateUser({username,email,password});
     }

     async loginUser({email,password}){
        try{

            const user = await Repositories.findEmailUser(email);

            if(!user) throw new Error('Invalid credentials');

            const match=await bcrypt.compare(password,user.password);

            if(!match){
                return {
                    message: "Incorrect password",
                    error: Error('Incorrect password')
                };
            }

            const token = Util.sign({userId: user.id,email: user.email,username: user.username});

            return token;

        }catch(error){

        }
     }
}


module.exports=new AuthService();