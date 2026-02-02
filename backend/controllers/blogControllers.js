const Blog = require("../models/blogSchema");
const User  = require("../models/userSchema");
const { verifyJwt } = require("../utils/generateJwt");

async function createBlog(req,res){
    try{
        const isValid = await verifyJwt(req.body.token)
        if(!isValid){
            return res.status(400).json({
                success : false,
                message : "Invalid token",
            })
        }
        const {title,description,draft,creator} = req.body;

        if(!title){
            return res.status(400).json({
                success : false,
                message : "Please fill the title",
            })
        }

        if(!description){
            return res.status(400).json({
                success : false,
                message : "Please fill the description",
            })
        }

        const findUser = await User.findById(creator);
        if(!findUser){
            return res.status(400).json({
                success : false,
                message : "User not found, Please login",
            })
        }

        const blog =  await Blog.create({description,title,draft,creator});
        await User.findByIdAndUpdate(creator, {$push  : {blogs:blog._id}})
        return res.status(200).json({
            success : true,
            message : "Blog created successfully",
            blog
        })
    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message,
        })
    }
}

async function getBlogs(req,res){
    try{
        const blogs = await Blog.find({draft: false}).populate({
            path : "creator",
            select : "-password"
        });
        return res.status(200).json({
            success : true,
            message : "Blogs fetched successfully",
            blogs
        })
    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message,
        })
    }
}

async function getBlog(req,res){
    try{
        const {id} = req.params
        const blog = await Blog.findById(id);
        return res.status(200).json({
            success : true,
            message : "Blog fetched successfully",
            blog
        })
    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message,
        })
    }
}

async function updateBlog(req,res){

}

async function deleteBlog(req,res){

}

module.exports = {createBlog,getBlog,getBlogs,updateBlog,deleteBlog}