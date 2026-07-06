const express=require("express")
const app=express();
const cookieParser = require("cookie-parser");

app.use(cookieParser());
const dns = require("dns");

dns.setServers([
    "8.8.8.8",
    "8.8.4.4"
]);

const cors=require('cors');
const mongoose=require('mongoose')

require('dotenv').config();
const authroutes=require('./routes/auth')
const profileroutes=require('./routes/profile')
const listingroutes=require('./routes/listing')
const bookingroutes=require('./routes/booking')
app.use(cors());
app.use(express.json());
port=process.env.PORT;

app.get('/',(req,res)=>{
    res.send("my app is running  ")
    // 
   

   
});
app.use('/api/auth', authroutes);//for register and login
app.use('/api/profile', profileroutes);// for CRUD oPERATIONS ON profiles
app.use('/api/listings', listingroutes);// for listing the hotels on the site
app.use('/api/bookings', bookingroutes);//  for booking the stay

//// mongodb database connection 
console.log(process.env.MONGODB_URI);

if(!process.env.MONGODB_URI){
    throw new Error("MONGODB_URI missing");
}
mongoose.connect(process.env.MONGODB_URI).then(()=>{
    console.log("database connected ");
}).catch((err)=>{
    console.error(err)
})
 // starting the server

if(process.env.NODE_ENV !== "production"){
app.listen(port,()=>{
    console.log(`server is running on http://localhost:${port}`)

});
}

module.exports=app;