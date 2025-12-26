const router=require('express').Router();
const AuthController=require('../controller/auth.controller');

router.post('/register',(req,res)=>AuthController.registerController(req,res));
router.post('/login',(req,res)=>AuthController.loginController(req,res));

module.exports=router;