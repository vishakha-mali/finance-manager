const userModel = require('../models/userModel')

//login controller
const loginController = async(req,res) =>{
    try{
        const {email,password} = req.body
        const user = await userModel.findOne({email,password})
        if(!user){
            res.status(404).json({error:'User not Found'})
        }
        res.status(200).json({
            success:true,
            user
        })
    }catch(error){
        res.status(504).json({
            success:false,
            error:'Internal server error'})
    }
}
//register controller
const registerController =async (req,res) =>{
    try{
        const newUser = new userModel(req.body)
        await newUser.save()
        res.status(200).json({
            success:true,
            newUser
        })
    }catch(error){
        res.status(504).json({
            success:false,
            error:'Internal server error'})
    }
}

module.exports = {loginController,registerController}