const ChatRepositories=require('../repositories/message.repositories');



class ChatServices{

    async sendMessage(messageData){
        return await ChatRepositories.create(messageData);
    }

    async getRecentMessages(limit){
        return await ChatRepositories.findRecent(limit);
    }
}

module.exports=new ChatServices();