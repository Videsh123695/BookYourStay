const express=require('express');
const router=express.Router();
const auth = require('../middleware/auth')

const Listing=require('../models/listing')
const mongoose=require('mongoose')

// get listings

router.get('/', async(req, res)=>{
    try{
        const {location , minprice, maxprice}=req.query;
        const filter={};

        if(location){filter.location={$regex: location, $options:'i'};}
        if(minprice || maxprice){filter.price={};}
        if(minprice){filter.price.$gte= +minprice;}
        if(maxprice){filter.price.$gte= +maxprice;}

        const listings=await Listing.find(filter);
        res.json(listings);

    }catch(error){
        res.status(500).json({
            message:"error fetching listings"
        });

    }
});

// now api router for our own listed listings

router.get('/my-listing', auth, async(req, res)=>{
    try{
        if(!req.user.isHost){
            return res.status(403).json({
                message:'only host can view thier listings'
            });
        }

        const listing=await Listing.find({hostId: req.user.id});
        res.json(listing);
    }catch(error){
        res.status(500).json({message:'Error in fetching the listing'});
    }
})

// get listings by id

router.get('/:id', async(req, res)=>{
    try{
        if(!mongoose.Types.ObjectId.isValid(req.params.id)){
            return res.status(400).json({
                message:"Invalid listing id"
            });
        }
        const listing=await Listing.findById(req.params.id);

        if(!listing){ return res.status(404).json({message:'Listings not found'});}
        res.json(listing);


    }catch(error){
        res.status(500).json({message:"error fetching listings"});
    }  
});

//post listings

router.post('/', auth , async(req, res)=>{
    try{
        console.log("user data: ",req.user);
        if(!req.user.isHost){
            return res.status(403).json({
                message:'Only hosts can add listings'
            })
        }
        const listing= new Listing({ ...req.body, hostId:req.user.id})
        await listing.save();
        res.status(201).json(listing)

    }catch(error){
        console.log(error); // real error here
        res.status(500).json({mesaage:'error creating listings'});
    }
});

// put request 

router.put("/:id", auth , async(req, res)=>{

    try{

        const listing = await Listing.findById(req.params.id);

        if(!listing){
            return res.status(404).json({
                message:"listing not found"
            });
        }


        if(!listing.hostId.equals(req.user.id)){
            return res.status(403).json({
                message:"Unauthorized"
            });
        }


        const updated = await Listing.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new:true
            }
        );

        res.json(updated);

    }catch(error){

        console.log(error);

        res.status(500).json({
            message:"error updating Listing"
        });

    }

});

// delete listings by host

router.delete('/:id', auth, async(req, res)=>{
    try{
        const listing = await Listing.findById(req.params.id);

        if(!listing){
            return res.status(404).json({
                message:'Listing not found'
            });
        }
        console.log("Listing Host ID:", listing.hostId.toString());
console.log("Logged User ID:", req.user.id);

        if(!listing.hostId || !listing.hostId.equals(req.user.id)){
            return res.status(403).json({
                message:"Unauthorized"
            });
        }

        await listing.deleteOne();

        res.json({
            message:"Deleted Successfully"
        });

    }catch(error){
        console.log(error);

        res.status(500).json({
            message:'Error in deleting listings'
        });
    }
});

// now api router for our own listed listings

router.get('/my-listing', auth, async(req, res)=>{
    try{
        if(!req.user.isHost){
            return res.status(403).json({
                message:'only host can view thier listings'
            });
        }

        const listing=await Listing.find({hostId: req.user.id});
        res.json(listing);
    }catch(error){
        res.status(500).json({message:'Error in fetching the listing'});
    }
})
module.exports=router;
