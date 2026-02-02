const mongoose = require("mongoose");

let userSchema = new mongoose.Schema({
    name : String,
    email : {
        unique : true,
        type : String,
        required : true
    },
    password : {
        required : true,
        type : String
    },
    blogs : [
        {
           type : mongoose.Schema.Types.ObjectId,
           ref : "Blog" 
        }
    ]
})

const user = mongoose.model("User",userSchema);

module.exports = user