require("dotenv").config;
const mongoose = require("mongoose");
const initData = require("./data.js"); // imported initial data
const Listing = require("../models/listing.js"); // listing model or collection or table in sql

main()
  .then(() => {
    console.log("connnected to db");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect(process.env.MONGO_URL);
}

const initDB = async () => {
  await Listing.deleteMany({});
  await Listing.insertMany(initData.data); // data because the expoted is naed as data
  console.log("initilised");
};
initDB(); // executed initDB function
