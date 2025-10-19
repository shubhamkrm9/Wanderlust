// server.js
const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";
const app = express();
const PORT = process.env.PORT || 3000;
const ejsMate=require("ejs-mate");
const methodOverride=require("method-override");

const Listing = require("./models/listing.js");

// ====== Middleware ======
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(methodOverride("_method"));
app.engine("ejs",ejsMate);

// ====== EJS Setup ======
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

// ====== Static Files ======
app.use(express.static(path.join(__dirname, "public")));

// ====== MongoDB Connection ======
async function main() {
  await mongoose.connect(MONGO_URL);
}
main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log("Error conectimg to DB",err);
  });



// ====== Routes ======
app.get("/", (req, res) => {
//   res.render("index", { title: "Home Page" });
  res.send("hello")
});

app.get("/listings", (req, res) => {
  Listing.find({})
    .then((result) => {
      // console.log(result[0]);
      res.render("listing/index", { allListings: result });
    })
    .catch((err) => console.log(err));
});

app.get("/listings/new",(req,res)=>{
  res.render("listing/new.ejs");
})

app.post("/listings",async(req,res)=>{
  let newlisting =new Listing(req.body.listing);
  // console.log(req.body);
  await newlisting.save();
  console.log("A listing Created -> Details:",newlisting);
  res.redirect("/listings");
})

app.get("/listings/:id",async(req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  res.render("listing/show.ejs",{listing});
})

app.get("/listings/:id/edit",async(req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  res.render("listing/edit.ejs",{listing});
})

//Edit Route
app.put("/listings/:id",async(req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndUpdate(id,{...req.body.listing});
  res.redirect(`/listings/${id}`);
})


//delete route
app.delete("/listings/:id",async(req,res)=>{
  let {id}=req.params;
  await Listing.findByIdAndUpdate(id,{...req.body.listing});
  let deletedListing=await Listing.findByIdAndDelete(id);
  console.log("A listing deleted -> Details:",deletedListing);
  res.redirect("/listings");
})

// ====== Start Server ======

app.listen(PORT, () => {
  console.log(` Server running on http://localhost:${PORT}`);
});
