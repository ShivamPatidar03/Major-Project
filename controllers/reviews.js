const Listing = require("../models/listing");
const Review = require("../models/review");

module.exports.createReview = async(req, res)=>{        
    let listing = await Listing.findById(req.params.id);
    let newReview = new Review(req.body.review);           //review object name="review[ ]" )

    newReview.author = req.user._id;       // jo review create kar raha h uska id author me store kar dena h

    listing.reviews.push(newReview);         //listing ke under jo reviews array h uske under push ho raha h
    await newReview.save();
    await listing.save();

    req.flash("success", "New Review created successfully!");
    res.redirect(`/listings/${listing._id}`)
};

module.exports.destroyReview = async(req, res)=>{
    let {id , reviewId } = req.params;
    await Listing.findByIdAndUpdate(id, {$pull :{ reviews : reviewId}});
    await Review.findByIdAndDelete(reviewId);

    req.flash("success", "Review Deleted successfully!");
    res.redirect(`/listings/${id}`);
};