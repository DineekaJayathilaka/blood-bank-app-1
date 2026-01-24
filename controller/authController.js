const userModel = require("../models/userModel");
const bcrypt = require('bcryptjs');
const jwt = require("jsonwebtoken")

const registerController = async(req,res) => {

    try{
        const exisitingUser = await userModel.findOne({email:req.body.email})

        //validation
        if(exisitingUser){
            return res.status(200).send({
                success:false,
                message:'User Already exists'
            })
        }
        //hash password

        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(req.body.password,salt)
        req.body.password = hashedPassword

        //rest data
        const user = new userModel(req.body)
        await user.save()
        return res.status(201).send({
            success:true,
            message:'User Register Successfully',
            user,
            
        })

    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error In Register API',
            error,
        });
    }


};

//login call back
const loginController=async(req,res) =>{
    try {
        
        const user = await userModel.findOne({email:req.body.email})
        if(!user){
            return res.status(404).send({
                success:false,
                message:'User Not Found'
            })
        }

        //compair passwordr
        const compairPassword = await bcrypt.compare(req.body.password,user.password)
        if(!compairPassword){
            return res.status(401).send({
                success:false,
                message :"Invalid Credentials"
            })
        }

        const token = jwt.sign({userId:user._id},process.env.JWT_URL,{expiresIn:'1d'})
        return res.status(200).send({
            success:true,
            message:'loging succsessfully',
            token,
            user,
        })

    }catch(error){
        console.log(error)
        res.status(500).send({
            success:false,
            message:'Error In Login API',
            error:error.message
        })

    }
};

//GET CURRENT USER
const currentUserController =async(req,res) =>{
    try {
        const user = await userModel.findOne({_id:req.body.userId})
        return res.status(200).send({
            success:true,
            message:'User Fetched Successfully',
            user,
        })
    } catch (error) {
        console.log(error)
        return res.status(500).send({
            success:false,
            message:'unable to get current user',
            error,
        })
        
    }
};

module.exports = {registerController,loginController,currentUserController};