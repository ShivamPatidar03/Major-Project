const express = require("express");
const router = express.Router({mergeParams : true});

const Review = require("../models/review.js");
const Listing = require("../models/listing.js");
const wrapAsync = require("../utils/wrapAsync.js"); 

const { validateReview, isLoggedIn, isReviewAuthor } = require("../middleware.js");      //joi  for server side validation

const reviewController = require("../controllers/reviews.js");

//post review route
router.post("/", isLoggedIn ,validateReview , wrapAsync(reviewController.createReview));             //   /listings/:id/reviews   commomn routes for all requests

//delete review route
router.delete("/:reviewId", isLoggedIn, isReviewAuthor ,wrapAsync(reviewController.destroyReview));       


module.exports = router;    