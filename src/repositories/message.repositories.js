const messages= require('../models/message.model');

class MessageRepositories{

    async create(messageData){
        return await messages.create(messageData);
    }

    async findRecent(limit=50){
        return (await messages.find({})).sort({createAt: -1}).limit(limit).populate('sender','username').lean();
    }

}

module.exports=new MessageRepositories();