const mongoose = require('mongoose');
const BookingSchema = new mongoose.Schema({
 name:String,
 pickup:String,
 drop:String,
 distance:Number
});
module.exports = mongoose.model('Booking', BookingSchema);