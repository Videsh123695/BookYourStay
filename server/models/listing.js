const mongoose=require("mongoose");

const listingschema=new mongoose.Schema({
    title:String,
    description:String,
    location:String,
    price:Number,
    image:[String],
    hostId:{type:mongoose.Schema.Types.ObjectId, ref:"user"},
    bookingdates:[{start:Date, end:Date}]
});

module.exports=mongoose.model('Listing',listingschema)
