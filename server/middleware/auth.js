const jwt = require('jsonwebtoken')
const User=require('../models/user')

module.exports= async function (req,res,next){
        console.log("AUTH RUNNING");

    const token = req.header('Authorization')?.split(" ")[1];
    if(!token){
        return res.status(401).json({
            message:"no token provided"
        });
    }
    try{
        const decoded=jwt.verify(token, process.env.JWT_SECRET);
        console.log("Decoded token:", decoded);

        req.user=decoded;//important line

         const user = await User.findById(decoded.id);

        if(!user){
            return res.status(404).json({
                message:"User not found"
            });
        }


        req.user = {
            id:user._id,
            isHost:user.isHost
        };


        console.log("REQ USER:", req.user);
           
        next();
    }catch(error){
        return res.status(401).json({
            message:'invalid token '
        });
    }
}