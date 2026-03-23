// const express = require("express");
// const router = express.Router();
// const qwrapAsync=require("../utils/wrapAsync.js");
// const {listingSchema}=require("../schema.js");
// const ExpError=require("../utils/ExpError.js");
// const Listing = require("../models/listing.js");
// const { reviewSchema } = require("../schema.js");


// const validateListing = (req, res, next) => {
//     let { error } = listingSchema.validate(req.body);
//     if (error) {
//         throw new ExpError(400, error.details[0].message);
//     } else {
//         next();
//     }
// };


// //index route
// router.get("/",async (req,res)=>{
//    const allListings= await Listing.find({});
//    res.render("listings/index.ejs",{allListings});
// })

// //new route
// router.get("/new",(req,res)=>{
//     res.render("listings/new.ejs");
// });

// //show route
// router.get("/:id",async(req,res)=>{
//     let {id}=req.params;
//     const listing=await Listing.findById(id).populate("reviews");;
//     res.render("listings/show.ejs", { listing });
// });

// router.post(
//   "/",validateListing,
//   qwrapAsync(async (req, res, next) => {
//     const newListing = new Listing(req.body.listing);
//     await newListing.save();
//     res.redirect("/listings");
//   })
// );

// //edit route
// router.get("/:id/edit",async (req,res)=>{
//     let {id}=req.params;
//     const listing=await Listing.findById(id).populate("reviews");
//     res.render("listings/edit.ejs",{listing});
// });

// //update route

// router.put("/:id",validateListing,async(req,res)=>{
//     let {id}=req.params;
//     await Listing.findByIdAndUpdate(id,{...req.body.listing});
//     res.redirect(`/listings/${id}`);
// });

// //Delete route
// router.delete("/:id",async(req,res)=>{
//     let {id}=req.params;
//     let deletedListing=await Listing.findByIdAndDelete(id);
//     console.log(deletedListing);
//     res.redirect("/listings");
// });

// module.exports=router;

const express = require("express");
const router = express.Router();
const Listing = require("../models/listing.js");
const qwrapAsync = require("../utils/wrapAsync.js");
const ExpError = require("../utils/ExpError.js");
const { listingSchema } = require("../schema.js");

// Validation Middleware
const validateListing = (req, res, next) => {
  let { error } = listingSchema.validate(req.body);
  if (error) {
    throw new ExpError(400, error.details[0].message);
  } else {
    next();
  }
};

// INDEX
router.get("/", qwrapAsync(async (req, res) => {
  const allListings = await Listing.find({});
  res.render("listings/index.ejs", { allListings });
}));

// NEW
router.get("/new", (req, res) => {
  res.render("listings/new.ejs");
});

// SHOW
router.get("/:id", qwrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id).populate("reviews");

  if (!listing) {
    throw new ExpError(404, "Listing not found");
  }

  res.render("listings/show.ejs", { listing });
}));

// CREATE
router.post("/", validateListing, qwrapAsync(async (req, res) => {
  const newListing = new Listing(req.body.listing);
  await newListing.save();
  res.redirect("/listings");
}));

// EDIT
router.get("/:id/edit", qwrapAsync(async (req, res) => {
  let { id } = req.params;
  const listing = await Listing.findById(id);
  res.render("listings/edit.ejs", { listing });
}));

// UPDATE
router.put("/:id", validateListing, qwrapAsync(async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndUpdate(id, { ...req.body.listing });
  res.redirect(`/listings/${id}`);
}));

// DELETE
router.delete("/:id", qwrapAsync(async (req, res) => {
  let { id } = req.params;
  await Listing.findByIdAndDelete(id);
  res.redirect("/listings");
}));

module.exports = router;
