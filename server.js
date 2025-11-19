const express = require('express');
const app = express();
const connectDB = require('./config/db');
const bookingRoutes = require('./routes/bookingRoutes');
app.use(express.json());
connectDB();
app.use('/api/booking', bookingRoutes);
const port = process.env.PORT || 10000;
app.listen(port, ()=> console.log("Server running on "+port));