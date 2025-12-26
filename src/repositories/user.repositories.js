const users=require('../models/user.model');

class Repositories{

     async findEmailUser(email){
        return await users.findOne(email);
     }


     async CreateUser({username,email,password}){
        return await users.create({username,email,password});
     }

     async findByUserId(userId){
      return await users.findById(userId);
     }

}

module.exports=new Repositories();