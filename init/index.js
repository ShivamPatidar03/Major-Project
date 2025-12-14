const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
  .then(() => {
    console.log("connected to DB");
  })
  .catch((err) => {
    console.log(err);
  });

async function main() {
  await mongoose.connect(MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});          //empty
  initData.data = initData.data.map((obj) => ({ ...obj, owner : "6921b2d24e111a3f27708c9c" }));    // add owner field to each listing
  await Listing.insertMany(initData.data);
  console.log("data was initialized");
};

initDB();