const mongoose = require("mongoose");
// mongoose
//   .connect("mongodb://127.0.0.1:27017/wanderlust", {
//   })
//   .then(() => console.log("MongoDB connected"))
//   .catch((err) => console.error("MongoDB connection error:", err));

const schema=mongoose.Schema;
const listingSchema = new schema({
title:{
    type:String,
    required:true
},
description:{
    type:String
},
image:{
    filename:{type:String},
    url:{
        type:String,
        set:(v)=>v==="" ? "tegan-conway-u4epfKvTt2M-unsplash.jpg": v,
        default:"tegan-conway-u4epfKvTt2M-unsplash.jpg"
    }
    
},
price:{
    type:Number,

},
country:{
    type:String
},
location:{
    type:String
}
});

const Listing = mongoose.model("Listing", listingSchema);


module.exports=Listing;