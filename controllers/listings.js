const Listing = require("../models/listing.js");

const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');     
const mapToken = process.env.MAP_TOKEN;     
const geocodingClient = mbxGeocoding({accessToken: mapToken});      

module.exports.index = async (req, res)=>{                       
    let allListings = await Listing.find({});
    res.render("listings/index.ejs", {allListings});
};

module.exports.renderNewForm = (req,res)=>{
    res.render("listings/new.ejs");
};

module.exports.showListing = async(req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id)
    .populate({                      // populate reviews of the listing
        path :"reviews",
        populate:{
            path : "author",
        },
    })
    .populate("owner");      //populate owner of the listing
    
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    res.render("listings/show.ejs",{listing});
};

module.exports.createListing = async (req,res)=>{

    let response = await geocodingClient.forwardGeocode({
        query: req.body.listing.location,  
        limit: 1
      })
        .send();

    let url = req.file.path;
    let filename = req.file.filename;
    const newListing =  new Listing(req.body.listing);
    newListing.owner = req.user._id;              //assigning owner to the listing
    newListing.image = {url, filename};           //assigning image to the listing
 
    newListing.geometry = response.body.features[0].geometry;     //adding geometry to the listing
    
    let savedlisting =  await newListing.save();
    console.log(savedlisting);
    req.flash("success", "New listing created successfully!");
    res.redirect("/listings");
};

module.exports.renderEditForm = async (req,res)=>{
    let {id} = req.params;
    const listing = await Listing.findById(id);
    if(!listing){
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload","/upload/w_300");      //resizing image for edit form
  
    res.render("listings/edit.ejs", {listing , originalImageUrl});
};

module.exports.updateListing = async(req,res)=>{
    let {id} = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing});    //object that deconstruct the listing

    if(typeof req.file !== 'undefined'){      //if user has uploaded new image
    let url = req.file.path;
    let filename = req.file.filename;
    listing.image = {url, filename};           //updating image to the listing
    await listing.save();   
    }

    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);     
};

module.exports.destroyListing = async (req,res)=>{
    let {id} = req.params;
    let deletedListing = await Listing.findByIdAndDelete(id);         //post middleware call after this 
    console.log(deletedListing);
    req.flash("success", "Listing Deleted Successfully!");
    res.redirect("/listings");
};