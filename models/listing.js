const mongoose = require("mongoose");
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
},
reviews:[
    {
        type:schema.Types.ObjectId,
        ref:"Review",
    },
],
});

const Listing = mongoose.model("Listing", listingSchema);


module.exports=Listing;