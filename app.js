const express=require("express");
const app=express(); 
const mongoose=require("mongoose");
const Listing=require("./models/listing.js");
const path=require("path");
const methodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const qwrapAsync=require("./utils/wrapAsync.js");
const ExpError=require("./utils/ExpError.js");
const {listingSchema}=require("./schema.js");
const Review=require("./models/review.js");


 
const listings=require("./routes/listing.js");
const reviews=require("./routes/review.js");

const MONGO_URL="mongodb://127.0.0.1:27017/wanderlust";  //connecting server to the database
main()
.then(()=>{
    console.log("Connect to db");
}).catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(MONGO_URL);
}

app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride("_method"));
app.engine('ejs', ejsMate);
app.use(express.static(path.join(__dirname,"/public")));


app.get("/",(req,res)=>{
    res.send("Hi , I am root");
})

const validateListing = (req, res, next) => {
    let { error } = listingSchema.validate(req.body);
    if (error) {
        throw new ExpError(400, error.details[0].message);
    } else {
        next();
    }
};

//index route
app.get("/listings",async (req,res)=>{
   const allListings= await Listing.find({});
   res.render("listings/index.ejs",{allListings});
})

//new route
app.get("/listings/new",(req,res)=>{
    res.render("listings/new.ejs");
});

//show route
app.get("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id).populate("reviews");;
    res.render("listings/show.ejs", { listing });
});

app.post(
  "/listings",validateListing,
  qwrapAsync(async (req, res, next) => {
    const newListing = new Listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");
  })
);

//edit route
app.get("/listings/:id/edit",async (req,res)=>{
    let {id}=req.params;
    const listing=await Listing.findById(id).populate("reviews");
    res.render("listings/edit.ejs",{listing});
});

//update route

app.put("/listings/:id",validateListing,async(req,res)=>{
    let {id}=req.params;
    await Listing.findByIdAndUpdate(id,{...req.body.listing});
    res.redirect(`/listings/${id}`);
});

//Delete route
app.delete("/listings/:id",async(req,res)=>{
    let {id}=req.params;
    let deletedListing=await Listing.findByIdAndDelete(id);
    console.log(deletedListing);
    res.redirect("/listings");
})

// app.all("*",(req,res,next)=>{
//     next(new ExpError(404,"Page not found"));
// });

app.use("/listings", listings);
app.use("/listings/:id/reviews", reviews);


//reviews post route

app.post("/listings/:id/reviews", async (req, res) => {
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);

    listing.reviews.push(newReview);
    await newReview.save();
    await listing.save();

    res.redirect(`/listings/${listing._id}`);
});

app.use((err,req,res,next)=>{
    let {statusCode,message}=err;
    res.render("error.ejs");
});


// app.get("/testListing",async (req,res)=>{
//     let sampleListing=new Listing({
//         title: "My New Villa",
//         description:"Buy the Beach",
//         price:1200,
//         location:"Calangute, Goa",
//         country:"India",
//     });
//     await sampleListing.save();
//     console.log("sample was saved");
//     res.send("Successfull testing");
// });

app.listen(8080,()=>{
    console.log("Server is listening on port 8080");
});



// const express = require("express");
// const app = express();
// const mongoose = require("mongoose");
// const path = require("path");
// const methodOverride = require("method-override");
// const ejsMate = require("ejs-mate");

// const ExpError = require("./utils/ExpError.js");

// // ROUTES
// const listings = require("./routes/listing.js");
// const reviews = require("./routes/review.js");

// const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

// // DB Connection
// main()
//   .then(() => console.log("Connected to DB"))
//   .catch((err) => console.log(err));

// async function main() {
//   await mongoose.connect(MONGO_URL);
// }

// // View Engine
// app.engine("ejs", ejsMate);
// app.set("view engine", "ejs");
// app.set("views", path.join(__dirname, "views"));

// // Middlewares
// app.use(express.urlencoded({ extended: true }));
// app.use(methodOverride("_method"));
// app.use(express.static(path.join(__dirname, "public")));

// // Home
// app.get("/", (req, res) => {
//   res.send("Hi, I am root");
// });

// // Routes
// app.use("/listings", listings);
// app.use("/listings/:id/reviews", reviews);

// // 404 Handler
// app.all("*", (req, res, next) => {
//   next(new ExpError(404, "Page Not Found"));
// });

// // Error Handler
// app.use((err, req, res, next) => {
//   let { statusCode = 500, message = "Something went wrong" } = err;
//   res.status(statusCode).render("error.ejs", { message });
// });

// // Server
// app.listen(8080, () => {
//   console.log("Server is listening on port 8080");
// });
