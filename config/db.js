const mongoose = require('mongoose');
const connectDB = async ()=>{
 try{
   await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/booking');
   console.log("Mongo Connected");
 }catch(err){ console.log(err); }
};
module.exports = connectDB;