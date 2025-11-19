const express = require('express');
const router = express.Router();
router.post('/create',(req,res)=>{
 res.json({message:'Booking created', data:req.body});
});
module.exports = router;