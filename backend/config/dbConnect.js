const mongoose = require("mongoose"); 

async function dbConnect(params) {
    try {
        await mongoose.connect("mongodb://localhost:27017/Blogdatabase");
        console.log("Database connected successfully");
    } catch (error) {
        console.log("Some error occured while connecting database.");
        console.log(error);
    }    
}

module.exports = {dbConnect}