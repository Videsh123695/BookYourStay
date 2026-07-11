const express=require('express');
const router=express.Router();

const Booking=require('../models/booking');
const auth=require('../middleware/auth');

// creating router for post post the bookings

router.post('/', auth, async(req, res)=>{
    try{
        const {listingId, checkIn, checkOut}=req.body;
        const booking= new Booking({
            listingId,
            userId:req.user.id,
            checkIn,
            checkOut
        });
        await booking.save();
        res.status(201).json(booking);
        console.log("error")
    }catch(error){
        console.log(error);
        res.status(500).json({message:'Error in creating the booking'});
    }
})

// router to get all  the bookings by their id

router.get('/my-bookings', auth , async(req, res)=>{
    try{
        const bookings= await Booking.find({userId: req.user.id}).populate("listingId");
        res.status(200).json(bookings);
        console.log('your request got successful')
      
    }catch(error){
        console.log(error);
        res.status(500).json({
            message:'Error reading Bookings'
        })
    }
})

// Get a single booking by thier id 

router.get('/:id', auth, async(req, res)=>{
    try{

        const booking= await Booking.findById(req.params.id).populate("listingId");
        if(!booking){return res.status(404).json({message:"booking not found"});}
        // id comparison
        if(booking.userId.toString()!==req.user.id.toString()){
            return res.status(403).json({message:'unauthorized'});
        }

        res.json(booking);

    }catch(error){
        console.log(error);
        res.status(500).json({
            message : "internal server error in gettting you booking"
        })
    }
});

// router to update the booking by the booking id itself

router.put('/:id', auth, async(req, res)=>{
    try{
        const booking = await Booking.findById(req.params.id);

        if(!booking){return res.status(404).json({message:"Booking not found"});}

        if(booking.userId.toString()!==req.user.id.toString()){
            return res.status(403).json({
            message:"Unauthorized"})
        }

        const {checkIn , checkOut}=req.body;
        booking.checkIn = checkIn || booking.checkIn;
        booking.checkOut = checkOut|| booking.checkOut;

        await booking.save()

        res.json(booking);

    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"Error Updating booking "
        });
    }
})

// router for deleting the booking by id

router.delete('/:id', auth , async(req, res)=>{
    try{
        const booking= await Booking.findById(req.params.id).populate("listingId");
        if(!booking){return res.status(404).json({message:"booking not found"});}
        // id comparison
        if(booking.userId.toString()!==req.user.id.toString()){
            return res.status(403).json({message:'unauthorized'});
        }

        // await Booking.deleteOne();
        await booking.deleteOne();

        res.json({
            message:"Booking deleted",
        });


    }catch(error){
        console.log(error);
        res.status(500).json({
            message:"internal seerver error while  deleting the booking "
        })

    }
})

module.exports= router;