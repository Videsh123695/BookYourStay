const mongoose= require('mongoose');
const Listing = require('../routes/listing');

const bookingschema= new mongoose.Schema({

    listingId:{type:mongoose.Schema.Types.ObjectId, ref:"Listing"},
    userId:{type:mongoose.Schema.Types.ObjectId, ref:"user"},
    checkIn:Date,
    checkOut: Date

})

module.exports=mongoose.model("Bookings",bookingschema);
