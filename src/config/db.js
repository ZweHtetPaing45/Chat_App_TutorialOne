const mongoose=require('mongoose');
const logger = require('../middlewares/logger');
require('dotenv').config();


const connectDB=async ()=>{
    try{

        mongoose.connect(process.env.MONGO_URI);

        logger.info('MongoDB connected successfully');

    }catch(error){
        logger.debug(`MongoDB connection error: ${error.message}`);
        process.exit(1);
    }
}

module.exports=connectDB;