const userSchema = require('../models/userModel');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken')
const saltround = 10;

const create = async(req,res) => {
    const {name,email,password,phone} = req.body;
    try{
        const user = await userSchema.findOne({email})
        if(user)
        {
            return res.status(400).json({msg:"user already exists"})
        }
        const hashedpassword = await bcrypt.hash(password,saltround)
        const newdata = await new userSchema({
            name,
            email,
            password:hashedpassword,
            phone
        })

        await newdata.save();
        res.status(200).json({msg: "User data created",newdata:newdata});

    }catch(error)
    {
        res.status(500).json({msg:"Internal server error"});
    }
}

const login = async(req,res)=>{
    const {email,password} = req.body;

    try{
        const user = await userSchema.findOne({email})
        const token = jwt.sign({id:user._id,name:user.name},process.env.SECRET_KEY,{expiresIn:'1hr'})
        if(!user)
        {
            return res.status(400).json({msg:"User not found"})
        }
        const matchPassword = await bcrypt.compare(password, user.password)
        if(!matchPassword)
        {
            return res.status(404).json({msg:"invalid credentials"})
        }

        res.status(200).json({msg:"Successfully login happened",token:token})
        
    }catch(error){
        res.status(500).json({msg:"Server error"})
        
            
        }
}
module.exports = {create,login}