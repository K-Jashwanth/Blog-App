const express = require("express");
const router = express.Router();
const {getBlog,getBlogs,createBlog,updateBlog,deleteBlog} = require("../controllers/blogControllers")

router.post("/blogs", createBlog);
router.get("/blogs", getBlogs);
router.get("/blogs/:id", getBlog);
router.patch("/blogs/:id", updateBlog);
router.delete("/blogs/:id", deleteBlog);

module.exports = router