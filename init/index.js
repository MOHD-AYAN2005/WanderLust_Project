const mongoose = require('mongoose');
const initData = require("./data.js"); 
const Listing = require("../models/listing.js");

const MONGOOSE_URL = "mongodb://127.0.0.1:27017/wanderlust";

main()
.then(() => {
    console.log("dbs connected");
})
.catch((err) => {
    console.log(err);
})
async function main(){
    await mongoose.connect(MONGOOSE_URL);
}
const initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
        ...obj,
        owner : "6a5cf673606a0af8295530b1",
    }));
    await Listing.insertMany(initData.data);
    console.log("data was inserted");
};
initDB();