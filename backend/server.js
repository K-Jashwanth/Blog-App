const express = require("express");
// const mongoose = require("mongoose")
const app = express();
const cors = require("cors");
const { dbConnect } = require("./config/dbConnect");
// const { user } = require("./models/userSchema");
const userRoutes = require("./routes/userRoutes")
const blogRoutes = require("./routes/blogRoutes")

app.use(express.json());
app.use(cors());

app.use("/api/v1",userRoutes);
app.use("/api/v1",blogRoutes);

app.listen(3000, ()=>{
    console.log("Server started successfully");
    dbConnect();
})