const Blog = require('../models/blogModel')
const jwt = require('jsonwebtoken')

const createBlog = async (req,res)=>{
    const {title,description} = req.body;
    

    try{
        const newData = await new Blog(
            {
                title,
                description,
                author: req.user.name
            })

        await newData.save();
        res.status(200).json({msg:"created successfully",data:newData})
    } catch(error){
        res.status(500).json({msg:"server error"})
        console.log(error)

    }
}

const getPosts = async (req,res) => {
    try{
        const posts = await Blog.find().sort({createdAt:-1})
        res.status(200).json({msg:"all posts", data:posts})
    }catch(error)
    {
        res.status(500).json({msg:"server error"})
    }
}

const updatePosts = async(req,res)=> {
    try{
        const {id} = req.params;
        const update = await Blog.findByIdAndUpdate(id,req.body,{new:true})
        if(!update){
            res.status(404).json({msg:"post not found"})
        }
        res.status(200).json({msg:'post updated successfully',updatedata:update})
    }catch(error){
        res.status(500).json({msg:"server error"})
    }
}

const deletePosts = async (req,res) => {
    try{
        const {id} = req.params;
        const deletepost = await Blog.findByIdAndDelete(id)
        if(!deletepost){
            res.status(400).json({msg:'post not found'})
        }
        res.status(200).json({msg: 'post deleted successfully'})
    }catch(error)
    {

        res.status(500).json({msg: "server error"})
    }
}

module.exports = {createBlog, getPosts, updatePosts, deletePosts};