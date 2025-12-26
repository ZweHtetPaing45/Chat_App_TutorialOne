const express=require('express');

const AuthRouter=require('./src/routes/auth.router');

const app=express();

app.use(express.json());

app.use('/api/auth',AuthRouter);

module.exports=app;