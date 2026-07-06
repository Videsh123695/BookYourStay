const express=require('express');
const router=express.Router();

const auth=require('../middleware/auth');
const Profile = require('../models/profile')

//Get
router.get('/', auth , async (req,res)=>{
    try{
        const profile=await Profile.findOne({user: req.user.id});
        if(!profile){
            return res.status(404).json({
                message:"profile not found"
            });
        }
        res.json(profile);
    }catch(err){
        res.status(500).json({
            message:"server error"
        });
    }
});

//post

router.post('/', auth,async(req,res)=>{
    try{
        const profiledata={...req.body, user:req.user.id};
        const existingProfile=await Profile.findOne({user:req.user.id});
        if(existingProfile)
            return res.status(400).json({message:'profile already exist'});
        const profile=new Profile(profiledata);
        await profile.save();
        res.status(201).json(profile);

    }catch(err){
        res.status(500).json({message:"Server Error"});

    }
})

//put

router.put('/',auth, async(req,res)=>{
    try{
        const updateprofile=await Profile.findOneAndUpdate({
            user:req.user.id,
        },
        {
            $set:req.body,
        },{
            new:true
        }
    );
    if(!updateprofile){
        return res.status(404).json({
            message:"profile not found"
        });
    }
    res.json(updateprofile);

    }catch(error){
        res.status(500).json({message:"can't update , profile not found with this id"});
    }
});

//delete by host

router.delete('/', auth , async(req, res)=>{
    try{
        const profile= await Profile.findOneAndDelete({user:req.user.id});
        if(!profile){
            return res.status(404).json({
                message:' no user exist on this  id '
            });
           
        }
         res.status(200).json({success:true,
            message:'profile deleted successfully'});

    }catch(error){
        res.status(500).json({
            messsage:"can't delete profile, due to sever error"

        });
    }
})

module.exports=router;