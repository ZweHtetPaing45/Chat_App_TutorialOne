const http=require('http');
const {Server}=require('socket.io');
const app=require('./app');
const util=require('./src/utils/jwt.util');
const UserRepositories=require('./src/repositories/user.repositories');
const ChatServices=require('./src/services/chat.service');

const connectDB=require('./src/config/db');
const logger = require('./src/middlewares/logger');

const port=process.env.PORT;

(async()=>{
    connectDB();

    const server=http.createServer(app);

    const io=new Server(server,{
        cors: {
            origin: "*"
        }
    });

    io.use(async(socket,next)=>{
        try{

            const token= socket.handshake.auth?.token;
            if(!token) return next(new Error('Authentication Error'));

            const decoded= util.verify(token);
            if(!decoded) return next(new Error('Authentication Error'));
            const user=await UserRepositories.findByUserId(decoded.userId);
            if(!user) return next(new Error('Authentication Error'));

            socket.user={id: user._id,username: user.username};
            next();

        }catch(error){
            next(new Error('Authentication Error'));
        }
    });

    io.on('connection',(socket)=>{
        logger.info(`User ${socket.user.username} connected`);

        socket.on('send:message',async(data)=>{
            try{
                 const msg= await ChatServices.sendMessage({
                sender: socket.user.id,
                recipient: data.recipientId,
                text: data.text,
                room: data.room
            });

            const output={
                id: msg._id,
                sender: msg.sender,
                text: msg.text,
                createAt: msg.createAt,
                recipient: msg.recipient,
                room: msg.room
            };

            if(data.room){
                io.to(data.room).emit('message',output);
            }else if(data.recipientId){
                io.to(data.recipientId).emit('message',output);
                socket.emit('message',output);
            }else{
                io.emit('message',output);
            }

            }catch(error){
                logger.error('Socket message error: %0',error);
                socket.emit('error',{message: 'Message failed'});
            }
        });

        socket.on('disconnect',()=>{
            logger.info(`User ${socket.user.username} disconnected`);
        });
    });

    app.listen(port,()=>{
        logger.info(`Server running in ${process.env.NODE_ENV} mode on port ${port}`);
    });
})();