// const express = require("express");
// const router = express.Router();
// const Listing = require("../models/listing.js");
// const Review = require("../models/review.js");
// const { reviewSchema } = require("../schema.js");
// const ExpError = require("../utils/ExpError.js");

// const validateReview = (req,res,next)=>{
//   let { error } = reviewSchema.validate(req.body);
//   if(error){
//     throw new ExpError(400,error.details[0].message);
//   }
//   next();
// };

// // Create Review
// router.post("/", validateReview, async (req,res)=>{
//   let listing = await Listing.findById(req.params.id);
//   let newReview = new Review(req.body.review);

//   listing.reviews.push(newReview);
//   await newReview.save();
//   await listing.save();

//   res.redirect(`/listings/${listing._id}`);
// });

// // Delete Review
// router.delete("/:reviewId", async (req,res)=>{
//   let { id, reviewId } = req.params;

//   await Listing.findByIdAndUpdate(id,{
//     $pull:{ reviews: reviewId }
//   });

//   await Review.findByIdAndDelete(reviewId);

//   res.redirect(`/listings/${id}`);
// });

// module.exports = router;



const express = require("express");
const router = express.Router({ mergeParams: true });

const Listing = require("../models/listing.js");
const Review = require("../models/review.js");
const qwrapAsync = require("../utils/wrapAsync.js");

// CREATE REVIEW
router.post("/", qwrapAsync(async (req, res) => {
  let listing = await Listing.findById(req.params.id);
  let newReview = new Review(req.body.review);

  listing.reviews.push(newReview);

  await newReview.save();
  await listing.save();

  res.redirect(`/listings/${listing._id}`);
}));

module.exports = router;
