const {createLogger,format,transports}=require('winston');

const path= require('path');

const logger=createLogger({
    level: process.env.NODE_ENV === 'development' ? 'debug' : 'info',
    format: format.combine(
        format.timestamp({format: 'YYYY-MM-DD HH:mm:ss'}),
        format.errors({stack: true}),
        format.json()
    ),
    transports: [
        new transports.File({filename: path.join(__dirname, '../logs/error.log'),level: 'error'}),
        new transports.File({filename: path.join(__dirname, '../logs/combined.log')}),
        new transports.Console({
            format: format.combine(
                format.colorize(),
                format.printf(({level,message,timestamp,stack})=>{
                    return `${timestamp} ${level}: ${stack || message}`;
                })
            )
        })
        
    ]
})

module.exports=logger;